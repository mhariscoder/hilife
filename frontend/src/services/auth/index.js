import { AxiosInstance } from "../../config/axios";
import { LOGIN, SENDRESETOTP } from "../../constants/api-routes";
import { store } from "../../store";
import { login as loginAction } from "../../store/slices/user";

export const login = (params) => {
    // AxiosInstance.post(LOGIN, params).then((res) => {
    //     store.dispatch(loginAction(res.data));
    // });

    store.dispatch(loginAction({}));
}

export const sendResetOtp = (params) => {
    AxiosInstance.post(SENDRESETOTP, params);
}

export const verifyResetOtp = (params) => {
    // AxiosInstance.post(RESETOTP, params);
}

export const changePassword = (params) => {
    // AxiosInstance.post(RESETOTP, params);
}