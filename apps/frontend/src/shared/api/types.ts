export type ApiError = {
  statusCode: number;
  code: string;
  message: string;
  field?: string;
};

export type ApiErrorResponse = {
  statusCode?: number;
  code?: string;
  error?: string;
  message?: string | string[];
  field?: string;
};