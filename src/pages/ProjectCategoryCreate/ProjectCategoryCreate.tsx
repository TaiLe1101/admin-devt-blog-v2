import { SaveFilled } from "@ant-design/icons";
import { Button, Form, Input, message, Space, type FormProps } from "antd";
import { isAxiosError } from "axios";
import { useCallback, useState } from "react";
import type { ReqProjectCategoryCreate } from "~/apis/ProjectCategoryApi/dto/req-project-category-create";
import { projectCategoryApi } from "~/apis/ProjectCategoryApi/ProjectCategoryApi";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import { generateSlug } from "~/utils/generateSlug";

export default function ProjectCategoryCreate() {
  const [form] = Form.useForm<ReqProjectCategoryCreate>();
  const [submiting, setSubmitting] = useState(false);

  const onFinish: FormProps<ReqProjectCategoryCreate>["onFinish"] = async (
    values
  ) => {
    setSubmitting(true);
    try {
      await projectCategoryApi.createProjectCategory(values);
      message.success("Tạo danh mục thành công");
      form.resetFields();
    } catch (error) {
      if (isAxiosError<ApiErrorResponse>(error)) {
        if (error.response) {
          message.error(error.response.data.message);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const onFinishFailed: FormProps<ReqProjectCategoryCreate>["onFinishFailed"] =
    (errorInfo) => {
      console.log("Failed:", errorInfo);
    };

  const handleGenerateSlug = useCallback(() => {
    const name = form.getFieldValue("name");
    if (!name) {
      return;
    }
    const slug = generateSlug(name);
    console.log("Generated slug:", slug);

    form.setFieldsValue({ slug });
  }, [form]);
  return (
    <Form
      form={form}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      layout="vertical"
    >
      <Form.Item<ReqProjectCategoryCreate>
        name="name"
        label="Tên danh mục"
        rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
      >
        <Space.Compact style={{ width: "100%" }}>
          <Input placeholder="Nhập tên danh mục" />
          <Button type="default" onClick={handleGenerateSlug}>
            Tự động tạo slug
          </Button>
        </Space.Compact>
      </Form.Item>
      <Form.Item<ReqProjectCategoryCreate>
        name="slug"
        label="Slug"
        rules={[{ required: true, message: "Vui lòng nhập slug" }]}
      >
        <Input placeholder="Nhập slug" />
      </Form.Item>
      <Form.Item<ReqProjectCategoryCreate> name="description" label="Mô tả">
        <Input.TextArea placeholder="Nhập mô tả" />
      </Form.Item>
      <Form.Item>
        <div className="flex justify-end">
          <Button
            type="primary"
            htmlType="submit"
            icon={<SaveFilled />}
            loading={submiting}
          >
            Tạo danh mục
          </Button>
        </div>
      </Form.Item>
    </Form>
  );
}
