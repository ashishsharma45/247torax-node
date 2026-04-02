import { api } from '@/utils/axiosInterceptor';
import { ACTION } from '@/types/interfaces';
import { setHeader } from '@/utils/helpers';
import { toastr } from '@/utils/sweetalert';
import { handleErrors } from '@/utils/handleError';
// import { registerService } from '@/store/services';
const API_URL = process.env.BACKEND_API_URL + 'auth/';

/* Login User */
export async function LoginUser(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${API_URL}login`, 'POST', { data: payload });
  if (res.status) {
    if (res?.data?.token) {
      toastr('Login Successful', 'success');
      setHeader(res.data.token, 'token');
    }
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}
/* Forgot Password User */
export async function forgotPassword(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${API_URL}forgot-password`, 'POST', { data: payload });
  if (res.status) {
    toastr(res.message, 'success');
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}
/* Forgot Password User */
export async function RESET_PASSWORD(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${API_URL}reset-password`, 'POST', { data: payload });
  if (res.status) {
    toastr(res.message, 'success');
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}

export async function SET_PASSWORD(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${API_URL}set-password`, 'POST', { data: payload });
  if (res.status) {
    toastr(res.message, 'success');
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}

export async function logoutUser(): Promise<unknown> {
  const res: ReturnType<any> = await api('/v1/api/auth/logout');
  if (res.status) {
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}

export async function register(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${API_URL}register`, 'POST', {
    data: payload,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  if (res.status) {
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}
