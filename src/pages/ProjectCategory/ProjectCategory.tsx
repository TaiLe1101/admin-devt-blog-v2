import { PlusOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projectCategoryApi } from "~/apis/ProjectCategoryApi/ProjectCategoryApi";
import { ROUTES } from "~/constant/Routes";
import ProjectCategoryList from "~/pages/ProjectCategory/components/ProjectCategoryList/ProjectCategoryList";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import type { ProjectCategory } from "~/types/ProjectCategory";

export default function ProjectCategory() {
  const [loading, setLoading] = useState(true);
  const [projectCategories, setProjectCategories] = useState<ProjectCategory[]>(
    []
  );

  useEffect(() => {
    const f = async () => {
      setLoading(true);
      try {
        const result = await projectCategoryApi.getProjectCategories();
        setProjectCategories(result.data.result);
        message.success(result.message);
      } catch (error) {
        if (isAxiosError<ApiErrorResponse>(error)) {
          if (error.response) {
            message.error(error.response.data.message);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    f();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const res = await projectCategoryApi.deleteProjectCategory(id);
      setProjectCategories((prev) => prev.filter((item) => item.id !== id));
      message.success(res.message);
    } catch (error) {
      if (isAxiosError<ApiErrorResponse>(error)) {
        if (error.response) {
          message.error(error.response.data.message);
        }
      }
    }
  };

  return (
    <>
      <section>
        <div className="flex justify-end">
          <Button type="primary" icon={<PlusOutlined />}>
            <Link to={ROUTES.PROJECT_CATEGORY_MANAGEMENT_CREATE}>
              Thêm danh mục mới
            </Link>
          </Button>
        </div>
      </section>
      <section className="mt-4">
        <ProjectCategoryList
          data={projectCategories}
          loading={loading}
          onDelete={handleDelete}
        />
      </section>
    </>
  );
}
