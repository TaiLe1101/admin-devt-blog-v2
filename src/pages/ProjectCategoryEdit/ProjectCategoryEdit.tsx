import { SaveFilled } from "@ant-design/icons";
import { Button, Form, Input, message, type FormProps } from "antd";
import { isAxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ReqProjectCategoryEdit } from "~/apis/ProjectCategoryApi/dto/req-project-category-update";
import { projectCategoryApi } from "~/apis/ProjectCategoryApi/ProjectCategoryApi";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import { generateSlug } from "~/utils/generateSlug";

export default function ProjectCategoryEdit() {
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm<ReqProjectCategoryEdit>();
  const [submiting, setSubmitting] = useState(false);

  useEffect(() => {
    const f = async () => {
      if (!id) return;

      try {
        const response = await projectCategoryApi.detailProjectCategory(
          Number(id)
        );

        const data = {
          name: response.data.name,
          slug: response.data.slug,
          description: response.data.description,
        } as ReqProjectCategoryEdit;

        form.setFieldsValue(data);
        console.log("Form values after setting:", form.getFieldsValue());
      } catch (error) {
        if (isAxiosError<ApiErrorResponse>(error)) {
          if (error.response) {
            message.error(error.response.data.message);
          }
        }
      }
    };

    f();
  }, [form, id]);

  const onFinish: FormProps<ReqProjectCategoryEdit>["onFinish"] = async (
    values
  ) => {
    if (!id) return;
    setSubmitting(true);
    try {
      await projectCategoryApi.updateProjectCategory(Number(id), values);
      message.success("Cập nhật danh mục thành công");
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

  const onFinishFailed: FormProps<ReqProjectCategoryEdit>["onFinishFailed"] = (
    errorInfo
  ) => {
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
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
        <Form.Item<ReqProjectCategoryEdit>
          name="name"
          label="Tên danh mục"
          rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
          style={{ flex: 1, marginBottom: 0 }}
        >
          <Input placeholder="Nhập tên danh mục" />
        </Form.Item>
        <Button
          type="default"
          onClick={handleGenerateSlug}
          style={{ marginTop: 30 }}
        >
          Tự động tạo slug
        </Button>
      </div>
      <Form.Item<ReqProjectCategoryEdit>
        name="slug"
        label="Slug"
        rules={[{ required: true, message: "Vui lòng nhập slug" }]}
      >
        <Input placeholder="Nhập slug" />
      </Form.Item>
      <Form.Item<ReqProjectCategoryEdit> name="description" label="Mô tả">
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
            Cập nhật danh mục
          </Button>
        </div>
      </Form.Item>
    </Form>
  );
}
