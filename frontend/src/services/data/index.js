import { AxiosInstance } from "../../config/axios";
import { store } from "../../store";

export const getData = (route, action) => {
  return AxiosInstance.get(route).then((res) => {
    if (action) {
      store.dispatch(action(res.data));
    }
    return res;
  });
};

export const postData = (route, action, params, config) => {
  return AxiosInstance.post(route, params, config).then((res) => {
    if (action) {
      store.dispatch(action(res.data));
    }
    return res;
  });
};
