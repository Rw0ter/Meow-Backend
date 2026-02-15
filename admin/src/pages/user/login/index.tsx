import {
  LockOutlined,
  MobileOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  LoginFormPage,
  ProFormText,
} from '@ant-design/pro-components';
import { history, useModel } from '@umijs/max';
import { Alert, Button, Card, Segmented, Space, Typography, message } from 'antd';
import React, { useEffect, useMemo, useState } from 'react';
import { getCurrentPhoneCode, loginByPassword, loginByPhone } from '@/services/backend';

type LoginMode = 'password' | 'phone';

const LoginPage: React.FC = () => {
  const [mode, setMode] = useState<LoginMode>('password');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [phoneCode, setPhoneCode] = useState<{ key: string; expiresAt: string; expiresInSeconds: number } | null>(null);
  const [phoneCodeLoading, setPhoneCodeLoading] = useState(false);
  const { setInitialState } = useModel('@@initialState');

  const modeOptions = useMemo(
    () => [
      { label: '账号密码登录', value: 'password' },
      { label: '手机号验证码登录', value: 'phone' },
    ],
    [],
  );

  const fetchPhoneCode = async () => {
    try {
      setPhoneCodeLoading(true);
      const res = await getCurrentPhoneCode();
      setPhoneCode(res.rows);
    } catch (err: any) {
      message.error(err?.message || '获取验证码失败');
    } finally {
      setPhoneCodeLoading(false);
    }
  };

  useEffect(() => {
    if (mode !== 'phone') return;
    fetchPhoneCode();
  }, [mode]);

  const handleSubmit = async (values: Record<string, any>) => {
    try {
      setErrorMessage('');
      const result =
        mode === 'password'
          ? await loginByPassword({
              username: String(values.username || ''),
              password: String(values.password || ''),
            })
          : await loginByPhone({
              phoneNum: String(values.phoneNum || ''),
              key: String(values.key || ''),
            });

      const rows = result.rows;
      localStorage.setItem('backend_token', rows.token);
      localStorage.setItem('backend_user', JSON.stringify(rows.user));

      setInitialState((prev) => ({
        ...prev,
        token: rows.token,
        currentUser: rows.user,
      }));
      message.success('登录成功');
      history.push('/manager');
    } catch (error: any) {
      const msg = error?.message || '登录失败';
      setErrorMessage(msg);
    }
  };

  return (
    <LoginFormPage
      title="省赛后端管理平台"
      subTitle="Ant Design Pro + Express 后端联动"
      logo="https://gw.alipayobjects.com/zos/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
      backgroundImageUrl="https://gw.alipayobjects.com/zos/bmw-prod/5f3f51f5-d7ea-4f33-8d8f-2f4ca5ce93ac.svg"
      onFinish={handleSubmit}
      containerStyle={{
        backdropFilter: 'blur(6px)',
      }}
    >
      <Card size="small" style={{ marginBottom: 16, background: 'rgba(245,250,255,0.65)' }}>
        <Space direction="vertical" style={{ width: '100%' }} size={12}>
          <Segmented
            options={modeOptions}
            value={mode}
            onChange={(val) => setMode(val as LoginMode)}
            block
          />
          <Typography.Text type="secondary">
            固定测试账号：<Typography.Text code>test01 / 123456</Typography.Text>；手机号验证码每 5 分钟动态切换
          </Typography.Text>
          {mode === 'phone' ? (
            <Space wrap>
              <Typography.Text type="secondary">
                当前验证码：<Typography.Text code>{phoneCode?.key || '------'}</Typography.Text>
                {phoneCode ? `（剩余 ${phoneCode.expiresInSeconds}s）` : null}
              </Typography.Text>
              <Button size="small" loading={phoneCodeLoading} onClick={fetchPhoneCode}>
                刷新验证码
              </Button>
            </Space>
          ) : null}
        </Space>
      </Card>

      {errorMessage ? (
        <Alert
          style={{ marginBottom: 16 }}
          type="error"
          showIcon
          message="登录失败"
          description={errorMessage}
        />
      ) : null}

      {mode === 'password' ? (
        <>
          <ProFormText
            name="username"
            fieldProps={{ size: 'large', prefix: <UserOutlined /> }}
            placeholder="请输入账号（test01）"
            rules={[{ required: true, message: '请输入账号' }]}
          />
          <ProFormText.Password
            name="password"
            fieldProps={{ size: 'large', prefix: <LockOutlined /> }}
            placeholder="请输入密码（123456）"
            rules={[{ required: true, message: '请输入密码' }]}
          />
        </>
      ) : (
        <>
          <ProFormText
            name="phoneNum"
            fieldProps={{ size: 'large', prefix: <MobileOutlined /> }}
            placeholder="请输入11位手机号"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^\d{11}$/, message: '手机号必须为11位数字' },
            ]}
          />
          <ProFormText
            name="key"
            fieldProps={{ size: 'large', prefix: <SafetyCertificateOutlined /> }}
            placeholder="请输入验证码（可点击上方刷新获取）"
            rules={[{ required: true, message: '请输入验证码' }]}
          />
        </>
      )}
    </LoginFormPage>
  );
};

export default LoginPage;
