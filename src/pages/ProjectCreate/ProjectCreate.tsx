import {
  DeleteOutlined,
  LoadingOutlined,
  PlusOutlined,
  SaveFilled,
} from "@ant-design/icons";
import {
  Button,
  Form,
  Input,
  message,
  Select,
  Upload,
  type FormProps,
  type UploadProps,
} from "antd";
import { isAxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import type { ReqProjectCreate } from "~/apis/ProjectApi/dto/req-project-create";
import { projectApi } from "~/apis/ProjectApi/ProjectApi";
import { projectCategoryApi } from "~/apis/ProjectCategoryApi/ProjectCategoryApi";
import { uploadApi } from "~/apis/UploadApi/UploadApi";
import TinyMCEWrapper from "~/components/TinyMCEWrapper/TinyMCEWrapper";
import { ENV } from "~/constant/Env";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import type { ProjectCategory } from "~/types/ProjectCategory";
import { generateSlug } from "~/utils/generateSlug";

export default function ProjectCreate() {
  const [form] = Form.useForm<ReqProjectCreate>();
  const [submiting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loadingSelect, setLoadingSelect] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageId, setImageId] = useState<string | null>(null);

  useEffect(() => {
    const f = async () => {
      setLoadingSelect(true);
      try {
        const result = await projectCategoryApi.getProjectCategories();
        setCategories(result.data.result);
        form.setFieldsValue({ categoryId: result.data.result[0]?.id });
        message.success(result.message);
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
    f();
  }, [form]);

  const onFinish: FormProps<ReqProjectCreate>["onFinish"] = async (values) => {
    setSubmitting(true);
    try {
      const result = await projectApi.createProject(values);
      message.success(result.message);
      form.resetFields();
      setImageUrl(null); // Reset image preview
      form.setFieldsValue({ categoryId: categories[0]?.id });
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

  const onFinishFailed: FormProps<ReqProjectCreate>["onFinishFailed"] = (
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

  const handleUpload: UploadProps["customRequest"] = async (options) => {
    const { file, onSuccess, onError } = options;

    setUploading(true);
    try {
      if (imageId) {
        const imageIdUpload = imageId.split("/").pop();
        await uploadApi.deleteImage(imageIdUpload!);
        setImageId(null); // Reset image ID after deletion
      }
      const result = await uploadApi.uploadImage({ file: file as File });
      console.log("Upload result:", result);
      const imageUrl = result.data.url;

      // // Set image URL to form field
      form.setFieldsValue({ thumbnail: imageUrl });

      // // Set image URL for preview
      setImageUrl(imageUrl);
      setImageId(result.data.public_id); // Store image ID for future reference

      message.success(result.message);
      onSuccess?.(result);
    } catch (error) {
      console.error("Upload error:", error);
      if (isAxiosError<ApiErrorResponse>(error)) {
        if (error.response) {
          message.error(error.response.data.message);
        } else {
          message.error("Upload ảnh thất bại!");
        }
      } else {
        message.error("Upload ảnh thất bại!");
      }
      onError?.(error as Error);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = async () => {
    if (imageId) {
      const imageIdUpload = imageId.split("/").pop();
      await uploadApi.deleteImage(imageIdUpload!);
      setImageId(null);
      setImageUrl(null);
      form.setFieldsValue({ thumbnail: undefined });
      message.success("Đã xóa ảnh!");
    }
  };

  const uploadButton = (
    <button className="border-none bg-none cursor-pointer" type="button">
      {uploading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Tải ảnh lên</div>
    </button>
  );

  return (
    <Form
      form={form}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      layout="vertical"
    >
      <Form.Item<ReqProjectCreate> label="Hình ảnh đại diện">
        <Upload
          name="avatar"
          listType="picture-card"
          className="avatar-uploader"
          showUploadList={false}
          accept="image/*"
          customRequest={handleUpload}
        >
          {imageUrl ? (
            <div
              style={{ position: "relative", width: "100%", height: "100%" }}
            >
              <img
                src={imageUrl}
                alt="avatar"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <Button
                icon={<DeleteOutlined />}
                type="primary"
                danger
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage();
                }}
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  zIndex: 1,
                }}
              />
            </div>
          ) : (
            uploadButton
          )}
        </Upload>
      </Form.Item>

      <Form.Item<ReqProjectCreate> hidden name="thumbnail">
        <Input />
      </Form.Item>
      <Form.Item<ReqProjectCreate>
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
        <Form.Item<ReqProjectCreate>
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

      <Form.Item<ReqProjectCreate>
        name="slug"
        label="Slug"
        rules={[{ required: true, message: "Vui lòng nhập slug" }]}
      >
        <Input placeholder="Nhập slug" />
      </Form.Item>

      <Form.Item<ReqProjectCreate> name="shortDescription" label="Mô tả ngắn">
        <Input placeholder="Nhập mô tả ngắn" />
      </Form.Item>

      <Form.Item<ReqProjectCreate> name="startDate" label="Ngày bắt đầu">
        <Input placeholder="Nhập ngày bắt đầu" />
      </Form.Item>

      <Form.Item<ReqProjectCreate> name="endDate" label="Ngày kết thúc">
        <Input placeholder="Nhập ngày kết thúc" />
      </Form.Item>

      <Form.Item<ReqProjectCreate> name="htmlContent" label="Nội dung">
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
            Tạo dự án
          </Button>
        </div>
      </Form.Item>
    </Form>
  );
}
