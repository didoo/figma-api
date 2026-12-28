import { AxiosError, AxiosResponse, Method as AxiosMethod, AxiosRequestConfig } from 'axios';

export function toQueryParams(x: any): string {
    if (!x) return '';
    return Object.entries(x).map(([ k, v ]) => (
        // Keep explicit false/0 values (e.g. svg_outline_text=false), only omit undefined/null/empty-string.
        k && v !== undefined && v !== null && v !== '' && `${k}=${encodeURIComponent(v as any)}`
    )).filter(Boolean).join('&')
}

export type Disposer = () => void;

export class ApiError extends Error {
    constructor(
        public error: AxiosError,
    ) {
        super(error.message);
        this.name = 'ApiError';
        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, ApiError);
        }
    }
}

// Axios hands on a body that it cannot parse as JSON as plain text (e.g. the login page of a proxy).
// An empty body is a valid answer: some endpoints return no content.
export function getResponseData<T>(response: AxiosResponse<T>): T {
    const { data, status, config, request } = response;
    if (typeof data === 'string' && data !== '') {
        throw new AxiosError(
            `Expected JSON but received text with status code ${status}`,
            AxiosError.ERR_BAD_RESPONSE,
            config,
            request,
            response,
        );
    }
    return data;
}

export type ApiRequestMethod = <T>(url: string, opts?: { method: AxiosMethod, data: AxiosRequestConfig["data"] }) => Promise<T>;
