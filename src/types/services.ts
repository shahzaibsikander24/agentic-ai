export interface ServiceError {
  code: string;
  message: string;
  status: number;
}

export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ServiceError };

export function ok<T>(data: T): ServiceResult<T> {
  return { ok: true, data };
}

export function fail(error: ServiceError): ServiceResult<never> {
  return { ok: false, error };
}
