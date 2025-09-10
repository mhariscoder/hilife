import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Outlet, useNavigate } from "react-router-dom";
import { getUser } from "../../helpers/local-storage";
import { HOME } from "../../constants/app-routes";
import { loginFromLocalStorage } from "../../store/slices/user";

const AuthRoutes = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const userFromStore = useSelector((state) => state.user);
    const userFromLocalStorage = getUser();
    useEffect(() => {
        if (userFromStore.access_token) {
            navigate(HOME);
        } else {
            if (userFromLocalStorage) {
                dispatch(loginFromLocalStorage(userFromLocalStorage));
                navigate(HOME);
            }
        }
    }, [userFromStore]);
    return <Outlet />;
}

export default AuthRoutes;