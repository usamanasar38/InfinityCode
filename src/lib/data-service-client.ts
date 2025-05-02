function getBaseUrl() {
  if (typeof window !== 'undefined')
    // browser should use relative path
    return '';
  if (process.env.VERCEL_URL)
    // reference for vercel.com
    return `https://${process.env.VERCEL_URL}`;
  if (process.env.RENDER_INTERNAL_HOSTNAME)
    // reference for render.com
    return `http://${process.env.RENDER_INTERNAL_HOSTNAME}:${process.env.PORT}`;
  // assume localhost
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || `${getBaseUrl()}/api` || '/api';

interface IHttpError<T> {
  status: number;
  code?: number;
  result?: T;
}

export interface HttpResponse<T> {
  data: T
}

export class HttpError<T> extends Error implements IHttpError<T> {
  status: number;
  code?: number;
  result?: T;

  constructor(message: string, httpResult: IHttpError<T>, options?: ErrorOptions) {
    super(message || '', options);
    this.status = httpResult.status;
    this.code = httpResult.code;
    this.result = httpResult.result;
  }
}

const getHeaders = () => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  return headers;
};

function constructQueryParams(params?: Record<string, string>): string {
  const queryParams = new URLSearchParams({ ...params });
  return queryParams.toString();
}

const handleResponseGracefully = async <T>(response: Response) => {
  const responseData = await response.json();
  if (!response.ok) {
    const errorMessage = responseData.error || responseData.message || response.statusText;

    throw new HttpError(errorMessage, {
      status: response.status,
      code: responseData.code,
      result: responseData.result,
    });
  }
  return responseData as HttpResponse<T>;
};

export const DataServiceClient = {
  get: async <T>(url: string, params: Record<string, string> = {}): Promise<HttpResponse<T>> => {
    const queryParams = constructQueryParams(params);

    const fullUrl = `${BASE_URL}${url}?${queryParams}`;
    const response = await fetch(fullUrl, {
      headers: getHeaders(),
    });

    return handleResponseGracefully<T>(response);
  },

  post: async <T>(
    url: string,
    data?: Record<string, unknown>,
    params: Record<string, string> = {}
  ): Promise<HttpResponse<T>> => {
    const queryParams = constructQueryParams(params);
    const fullUrl = `${BASE_URL}${url}?${queryParams}`;
    const response = await fetch(fullUrl, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    return handleResponseGracefully<T>(response);
  },

  postFormData: async <T>(
    url: string,
    formData: FormData,
    params: Record<string, string> = {},
    init: RequestInit = {}
  ): Promise<HttpResponse<T>> => {
    const queryParams = constructQueryParams(params);
    const fullUrl = `${BASE_URL}${url}?${queryParams}`;

    const headers = getHeaders();
    delete headers['Content-Type'];

    const response = await fetch(fullUrl, {
      ...init,
      method: 'POST',
      headers,
      body: formData,
    });

    return handleResponseGracefully<T>(response);
  },

  put: async <T>(url: string, data: Record<string, unknown>): Promise<HttpResponse<T>> => {
    const queryParams = constructQueryParams();
    const fullUrl = `${BASE_URL}${url}?${queryParams}`;

    const response = await fetch(fullUrl, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    return handleResponseGracefully<T>(response);
  },

  delete: async <T>(
    url: string,
    params: Record<string, string> = {},
    data?: Record<string, unknown>
  ): Promise<HttpResponse<T>> => {
    const queryParams = constructQueryParams(params);
    const fullUrl = `${BASE_URL}${url}?${queryParams}`;

    const response = await fetch(fullUrl, {
      method: 'DELETE',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    return handleResponseGracefully<T>(response);
  },
};
