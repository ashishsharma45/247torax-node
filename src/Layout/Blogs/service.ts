import { api } from '@/utils/axiosInterceptor';
import { ACTION } from '@/types/interfaces';
import { handleErrors } from '@/utils/handleError';
const BLOGS_API_URL = process.env.BACKEND_API_URL + 'blogs/';

/* Get Error Logs */
//eslint-disable-next-line no-unused-vars

export async function GET_BLOG(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${BLOGS_API_URL}list`, 'POST', { data: payload });
  if (res.status) {
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}

export async function LATESt_BLOG(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${BLOGS_API_URL}latest-list`, 'POST', { data: payload });
  if (res.status) {
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}

export async function GET_BLOG_DETAILS(action: ACTION): Promise<unknown> {
  const { payload } = action;
  const res: ReturnType<any> = await api(`${BLOGS_API_URL}detail/${payload?.slug}`);
  if (res.status) {
    return res;
  } else {
    // Handle Errors
    if (res.errors) return handleErrors(res.errors);
  }
}

export async function getBlogsDescription(action: ACTION): Promise<unknown> {
  const { payload } = action as { payload: any };
  const res: ReturnType<any> = await fetch(`${process.env.BACKEND_URL}/v1/front/api/blogs/detail/${payload?.slug}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP error! status: ${res.status}, response: ${errorText}`);
  }
  return res?.json();
}
