import * as XLSX from "xlsx";

function detectCsvDelimiter(headerLine) {
  const delimiters = [",", ";", "\t"];

  return delimiters
    .map((delimiter) => ({
      delimiter,
      count: parseCsvLine(headerLine, delimiter).length,
    }))
    .sort((first, second) => second.count - first.count)[0].delimiter;
}

function parseCsvLine(line, delimiter = ",") {
  const values = [];
  let value = "";
  let isQuoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (char === '"' && nextChar === '"') {
      value += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      isQuoted = !isQuoted;
      continue;
    }

    if (char === delimiter && !isQuoted) {
      values.push(value.trim());
      value = "";
      continue;
    }

    value += char;
  }

  values.push(value.trim());

  return values;
}

function parseScheduleCsv(csvText) {
  const lines = csvText
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");

  if (lines.length < 2) {
    throw new Error("File CSV cần có header và ít nhất một dòng dữ liệu.");
  }

  const delimiter = detectCsvDelimiter(lines[0]);
  const headers = parseCsvLine(lines[0], delimiter).map((header) =>
    header.trim().toLowerCase()
  );

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line, delimiter);

    return headers.reduce((row, header, index) => {
      row[header] = values[index] ?? "";
      return row;
    }, {});
  });
}

function normalizeScheduleRow(row) {
  return Object.entries(row).reduce((normalizedRow, [key, value]) => {
    normalizedRow[String(key).trim().toLowerCase()] =
      value === undefined || value === null ? "" : String(value).trim();

    return normalizedRow;
  }, {});
}

export async function parseScheduleFile(file) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (extension === "csv") {
    return parseScheduleCsv(await file.text()).map(normalizeScheduleRow);
  }

  const data = await file.arrayBuffer();
  const workbook = XLSX.read(new Uint8Array(data), {
    type: "array",
    cellDates: false,
  });
  const firstSheetName = workbook.SheetNames[0];

  if (!firstSheetName) {
    throw new Error("File Excel không có sheet dữ liệu.");
  }

  const rows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheetName], {
    defval: "",
    raw: false,
  });

  if (!rows.length) {
    throw new Error("File Excel không có dữ liệu để nhập.");
  }

  return rows.map(normalizeScheduleRow);
}
