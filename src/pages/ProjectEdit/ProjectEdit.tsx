import { SaveFilled } from "@ant-design/icons";
import { Button, Form, Input, message, Select, type FormProps } from "antd";
import { isAxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ReqProjectEdit } from "~/apis/ProjectApi/dto/req-project-edit";
import { projectApi } from "~/apis/ProjectApi/ProjectApi";
import { projectCategoryApi } from "~/apis/ProjectCategoryApi/ProjectCategoryApi";
import TinyMCEWrapper from "~/components/TinyMCEWrapper/TinyMCEWrapper";
import { ENV } from "~/constant/Env";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import type { ProjectCategory } from "~/types/ProjectCategory";
import { generateSlug } from "~/utils/generateSlug";

export default function ProjectEdit() {
  const { id } = useParams<{ id: string }>();

  const [form] = Form.useForm<ReqProjectEdit>();
  const [submiting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loadingSelect, setLoadingSelect] = useState(true);

  const fetchCategories = async () => {
    setLoadingSelect(true);
    try {
      const result = await projectCategoryApi.getProjectCategories();
      setCategories(result.data.result);
    } catch (error) {
      if (isAxiosError<ApiErrorResponse>(error)) {
        if (error.response) {
          message.error(error.response.data.message);
        }
      }
    } finally {
      setLoadingSelect(false);
    }
  };

  const fetchProjectDetail = async () => {
    try {
      const result = await projectApi.getDetailProject(Number(id));
      const data = {
        name: result.data.name,
        slug: result.data.slug,
        shortDescription: result.data.shortDescription,
        htmlContent: result.data.htmlContent,
        startDate: result.data.startDate,
        endDate: result.data.endDate,
        categoryId: result.data.categoryId
          ? result.data.categoryId
          : categories[0]?.id,
      } as ReqProjectEdit;
      console.log("Project data:", data);

      form.setFieldsValue(data);
    } catch (error) {
      if (isAxiosError<ApiErrorResponse>(error)) {
        if (error.response) {
          message.error(error.response.data.message);
        }
      }
    }
  };

  useEffect(() => {
    const f = async () => {
      await fetchCategories();
      await fetchProjectDetail();
    };
    f();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFinish: FormProps<ReqProjectEdit>["onFinish"] = async (values) => {
    setSubmitting(true);
    try {
      const result = await projectApi.updateProject(Number(id), values);
      message.success(result.message);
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

  const onFinishFailed: FormProps<ReqProjectEdit>["onFinishFailed"] = (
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
      <Form.Item<ReqProjectEdit>
        name="categoryId"
        label="Danh mục"
        rules={[{ required: true, message: "Vui lòng chọn danh mục" }]}
      >
        <Select
          loading={loadingSelect}
          options={categories.map((category) => ({
            value: category.id,
            label: category.name,
          }))}
        />
      </Form.Item>

      <div className="flex items-start gap-2 mb-4">
        <Form.Item<ReqProjectEdit>
          name="name"
          label="Tên dự án"
          rules={[{ required: true, message: "Vui lòng nhập tên dự án" }]}
          style={{ flex: 1, marginBottom: 0 }}
        >
          <Input placeholder="Nhập tên dự án" />
        </Form.Item>
        <Button
          type="default"
          onClick={handleGenerateSlug}
          style={{ marginTop: 30 }}
        >
          Tự động tạo slug
        </Button>
      </div>

      <Form.Item<ReqProjectEdit>
        name="slug"
        label="Slug"
        rules={[{ required: true, message: "Vui lòng nhập slug" }]}
      >
        <Input placeholder="Nhập slug" />
      </Form.Item>

      <Form.Item<ReqProjectEdit> name="shortDescription" label="Mô tả ngắn">
        <Input placeholder="Nhập mô tả ngắn" />
      </Form.Item>

      <Form.Item<ReqProjectEdit> name="startDate" label="Ngày bắt đầu">
        <Input placeholder="Nhập ngày bắt đầu" />
      </Form.Item>

      <Form.Item<ReqProjectEdit> name="endDate" label="Ngày kết thúc">
        <Input placeholder="Nhập ngày kết thúc" />
      </Form.Item>

      <Form.Item<ReqProjectEdit> name="htmlContent" label="Nội dung">
        <TinyMCEWrapper
          apiKey={ENV.API_KEY_TINY_MCE}
          init={{
            plugins:
              "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
            toolbar:
              "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
            entity_encoding: "raw",
            entities: "160,nbsp,38,amp,60,lt,62,gt",
            convert_urls: false,
          }}
        />
      </Form.Item>

      <Form.Item>
        <div className="flex justify-end">
          <Button
            type="primary"
            htmlType="submit"
            icon={<SaveFilled />}
            loading={submiting}
          >
            Cập nhật dự án
          </Button>
        </div>
      </Form.Item>
    </Form>
  );
}
