import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Form, Input, message } from "antd";
import { isAxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "~/apis/AuthApi/AuthApi";
import type { ReqLogin } from "~/apis/AuthApi/dto/req-login";
import { ROUTES } from "~/constant/Routes";
import {
  loginFailure,
  loginStart,
  loginSuccess,
} from "~/features/auth/authSlice";
import { useAppDispatch } from "~/hooks/redux";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";

export default function Login() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const navigator = useNavigate();

  const onFinish = async (values: ReqLogin) => {
    dispatch(loginStart());
    setLoading(true);
    try {
      const result = await authApi.login(values);
      const { token, info } = result.data;
      message.success(result.message);
      dispatch(loginSuccess({ user: info.user, token: token.accessToken }));
      navigator(ROUTES.DASHBOARD);
    } catch (e) {
      if (isAxiosError<ApiErrorResponse>(e)) {
        if (e.response) {
          message.error(e.response.data.message);
        }
      }
      dispatch(loginFailure());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="relative w-full max-w-md p-8 bg-white shadow-2xl rounded-lg overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30 transform -rotate-12 translate-x-20 animate-glare" />
        </div>
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-700">
          Xin chào Admin
        </h2>
        <Form name="loginForm" onFinish={onFinish} layout="vertical">
          <Form.Item
            name="username"
            label="Tên đăng nhập"
            rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập" }]}
          >
            <Input
              size="large"
              prefix={<UserOutlined className="text-gray-500" />}
              placeholder="Tên đăng nhập"
            />
          </Form.Item>
          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined className="text-gray-500" />}
              placeholder="Mật khẩu"
            />
          </Form.Item>
          <Form.Item>
            <Button
              loading={loading}
              type="primary"
              htmlType="submit"
              block
              size="large"
            >
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
