import type { Settings as LayoutSettings } from '@ant-design/pro-components';
import type { RequestConfig, RunTimeLayoutConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { Button, Space, Tag } from 'antd';
import defaultSettings from '../config/defaultSettings';

const loginPath = '/user/login';

type CurrentUser = {
  id: string;
  username: string;
  displayName?: string;
  role?: string;
  phoneNum?: string;
};

export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
  currentUser?: CurrentUser;
  token?: string;
}> {
  const token = localStorage.getItem('backend_token') || '';
  const userRaw = localStorage.getItem('backend_user');
  const currentUser = userRaw ? (JSON.parse(userRaw) as CurrentUser) : undefined;

  return {
    token,
    currentUser,
    settings: defaultSettings as Partial<LayoutSettings>,
  };
}

export const layout: RunTimeLayoutConfig = ({ initialState, setInitialState }) => {
  return {
    title: '省赛后端管理平台',
    onPageChange: () => {
      const { pathname } = history.location;
      const token = localStorage.getItem('backend_token');
      if (!token && pathname !== loginPath) {
        history.push(loginPath);
      }
    },
    actionsRender: () => {
      const user = initialState?.currentUser;
      if (!user) return [];

      return [
        <Space key="user-actions">
          <Tag color="blue">{user.role || 'user'}</Tag>
          <span>{user.displayName || user.username}</span>
          <Button
            size="small"
            onClick={() => {
              localStorage.removeItem('backend_token');
              localStorage.removeItem('backend_user');
              setInitialState((prev) => ({
                ...prev,
                token: '',
                currentUser: undefined,
              }));
              history.push(loginPath);
            }}
          >
            退出登录
          </Button>
        </Space>,
      ];
    },
    ...initialState?.settings,
  };
};

export const request: RequestConfig = {
  baseURL: '',
  timeout: 15000,
  requestInterceptors: [
    (config) => {
      const token = localStorage.getItem('backend_token');
      config.headers = {
        ...config.headers,
        'Content-Type': 'application/json',
      };
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: token,
        };
      }
      return config;
    },
  ],
  responseInterceptors: [
    (response) => {
      const data = response?.data;
      const isBizSuccess =
        data && typeof data.code !== 'undefined' && (data.code === 200 || data.code === 0);
      if (data && typeof data.code !== 'undefined' && !isBizSuccess) {
        const error = new Error(data.message || '请求失败');
        (error as Error & { code?: number }).code = data.code;
        throw error;
      }
      return response;
    },
  ],
};
