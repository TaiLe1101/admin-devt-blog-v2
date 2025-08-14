import { SaveFilled } from "@ant-design/icons";
import { Button, Form, Input, message, Select, type FormProps } from "antd";
import { isAxiosError } from "axios";
import { useState } from "react";
import type { ReqCreateSystemConfig } from "~/apis/SystemBasicConfigApi/dto/req-create-system-config";
import SystemBasicDynamicControl from "~/pages/SystemBasicConfigCreate/components/SystemBasicDynamicControl/SystemBasicDynamicControl";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";

export default function SystemBasicConfigCreate() {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [type, setType] = useState<ReqCreateSystemConfig["type"]>("text");

  const onFinish: FormProps<ReqCreateSystemConfig>["onFinish"] = async (
    values
  ) => {
    try {
      setSubmitting(true);
      console.log("Submitted values:", values);
      // const result = await systemConfigApi.createSystemBasicConfig(values);
      form.resetFields();
      // message.success(result.message);
    } catch (error) {
      if (isAxiosError<ApiErrorResponse>(error)) {
        if (error.response) {
          // Xử lý lỗi nếu cần
          message.error(error.response.data.message);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const onFinishFailed: FormProps<ReqCreateSystemConfig>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  const handleChangeControl = (value: string) => {
    console.log("Selected type:", value);
    setType(value as ReqCreateSystemConfig["type"]);
  };

  return (
    <>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<ReqCreateSystemConfig>
          label="Khóa"
          name="key"
          rules={[{ required: true, message: "Vui lòng nhập khóa!" }]}
        >
          <Input
            placeholder="Nhập khóa"
            onChange={(e) => {
              // Chuyển đổi tiếng Việt có dấu thành không dấu và thay khoảng cách bằng _
              const value = e.target.value
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "") // Loại bỏ dấu
                .replace(/đ/g, "d")
                .replace(/Đ/g, "D")
                .replace(/\s+/g, "_")
                .toLowerCase();

              form.setFieldValue("key", value);
            }}
          />
        </Form.Item>
        <Form.Item<ReqCreateSystemConfig>
          label="Mô tả"
          name="description"
          rules={[{ required: true, message: "Vui lòng nhập mô tả!" }]}
        >
          <Input placeholder="Nhập mô tả" />
        </Form.Item>

        <Form.Item<ReqCreateSystemConfig>
          label="type"
          name="type"
          initialValue={"text"}
        >
          <Select
            options={[
              { value: "text", label: "Text" },
              { value: "image", label: "Image" },
            ]}
            onChange={handleChangeControl}
          ></Select>
        </Form.Item>

        <SystemBasicDynamicControl
          type={type}
          placeholder="Nhập giá trị"
          label="Giá trị"
          name="value"
        />

        <Form.Item label={null}>
          <div className="flex justify-end">
            <Button
              type="primary"
              htmlType="submit"
              loading={submitting}
              icon={<SaveFilled />}
            >
              Lưu
            </Button>
          </div>
        </Form.Item>
      </Form>
    </>
  );
}
