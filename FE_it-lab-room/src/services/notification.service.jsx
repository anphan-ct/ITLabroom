import { CONST_APIS } from "../constants/apis.constant";
import { CONST_METHODS } from "../constants/methods.constant";
import { fetcher } from "../helpers/fetcher.helper";

export function getNotificationsFromApi() {
  return fetcher(CONST_APIS.NOTIFICATIONS.INDEX, {
    method: CONST_METHODS.GET,
  });
}

export function markNotificationAsReadFromApi(id) {
  return fetcher(CONST_APIS.NOTIFICATIONS.MARK_AS_READ(id), {
    method: CONST_METHODS.PATCH,
  });
}
