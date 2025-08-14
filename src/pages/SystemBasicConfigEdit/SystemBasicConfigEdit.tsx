import { SaveFilled } from "@ant-design/icons";
import {
  Button,
  Form,
  Input,
  message,
  Select,
  Skeleton,
  type FormProps,
} from "antd";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ReqEditSystemConfig } from "~/apis/SystemBasicConfigApi/dto/req-update-system-config";
import { systemConfigApi } from "~/apis/SystemBasicConfigApi/SystemBasicConfigApi";
import SystemBasicDynamicControl from "~/pages/SystemBasicConfigCreate/components/SystemBasicDynamicControl/SystemBasicDynamicControl";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";

export default function SystemBasicConfigEdit() {
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [type, setType] = useState<ReqEditSystemConfig["type"]>("text");

  useEffect(() => {
    const f = async () => {
      try {
        setLoading(true);
        const result = await systemConfigApi.getSystemBasicConfigDetail(
          Number(id)
        );
        // Gán dữ liệu vào form sau khi fetch thành công
        form.setFieldsValue({
          key: result.data.key,
          value: result.data.value,
        });

        message.success(result.message);
      } catch (error) {
        if (isAxiosError<ApiErrorResponse>(error)) {
          if (error.response) {
            // Xử lý lỗi nếu cần
            message.error(error.response.data.message);
          }
        }
      } finally {
        setLoading(false);
      }
    };
    f();
  }, [id, form]);

  const onFinish: FormProps<ReqEditSystemConfig>["onFinish"] = async (
    values
  ) => {
    try {
      setSubmitting(true);
      const result = await systemConfigApi.updateSystemBasicConfig(
        Number(id),
        values
      );

      message.success(result.message);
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

  const onFinishFailed: FormProps<ReqEditSystemConfig>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  const handleChangeControl = (value: string) => {
    console.log("Selected type:", value);
    setType(value as ReqEditSystemConfig["type"]);
  };

  return (
    <>
      {loading ? (
        <div className="w-full">
          <div className="mb-6">
            <Skeleton.Input active block />
          </div>
          <div className="mb-6">
            <Skeleton.Input active block />
          </div>
          <div className="flex justify-end">
            <Skeleton.Button active />
          </div>
        </div>
      ) : (
        <Form
          form={form}
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<ReqEditSystemConfig>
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
          <Form.Item<ReqEditSystemConfig>
            label="Mô tả"
            name="description"
            rules={[{ required: true, message: "Vui lòng nhập mô tả!" }]}
          >
            <Input placeholder="Nhập mô tả" />
          </Form.Item>

          <Form.Item<ReqEditSystemConfig>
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
      )}
    </>
  );
}
