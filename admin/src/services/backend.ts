import { request } from '@umijs/max';

export type LoginPayload = {
  username?: string;
  password?: string;
  phoneNum?: string;
  key?: string;
};

export type LoginRows = {
  token: string;
  authorization: string;
  tokenType: 'JWT';
  user: {
    id: string;
    username: string;
    displayName?: string;
    role?: string;
    phoneNum?: string;
  };
};

export async function loginByPassword(payload: Required<Pick<LoginPayload, 'username' | 'password'>>) {
  return request<{ code: number; message: string; rows: LoginRows }>('/api/auth/password-sessions', {
    method: 'POST',
    data: payload,
  });
}

export async function loginByPhone(payload: Required<Pick<LoginPayload, 'phoneNum' | 'key'>>) {
  return request<{ code: number; message: string; rows: LoginRows }>('/api/auth/phone-sessions', {
    method: 'POST',
    data: payload,
  });
}

export type PhoneCodeRows = {
  key: string;
  expiresAt: string;
  expiresInSeconds: number;
};

export async function getCurrentPhoneCode() {
  return request<{ code: number; message: string; rows: PhoneCodeRows }>('/api/auth/phone-codes/current', {
    method: 'GET',
  });
}

export async function listResource(resourcePath: string, params?: Record<string, any>) {
  return request<{
    code: number;
    message: string;
    rows: { items: Record<string, any>[]; total: number; page: number; pageSize: number };
  }>(`/api/${resourcePath}`, {
    method: 'GET',
    params,
  });
}

export async function createResource(resourcePath: string, data: Record<string, any>) {
  return request<{ code: number; message: string; rows: Record<string, any> }>(`/api/${resourcePath}`, {
    method: 'POST',
    data,
  });
}

export async function updateResource(resourcePath: string, id: string, data: Record<string, any>) {
  return request<{ code: number; message: string; rows: Record<string, any> }>(`/api/${resourcePath}/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteResource(resourcePath: string, id: string) {
  return request<{ code: number; message: string; rows: Record<string, any> }>(`/api/${resourcePath}/${id}`, {
    method: 'DELETE',
  });
}
