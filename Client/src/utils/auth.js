import {store} from '../app/store.js';
import { logout } from '../features/auth/authSlice';

export const forceLogout = () => {
    store.dispatch(logout());

    window.location.href = "/";
}