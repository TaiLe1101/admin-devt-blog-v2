import { PlusOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projectApi } from "~/apis/ProjectApi/ProjectApi";
import { ROUTES } from "~/constant/Routes";
import ProjectList from "~/pages/Project/components/ProjectList/ProjectList";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import type { Project } from "~/types/Project";

export default function Project() {
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const f = async () => {
      setLoading(true);
      try {
        const result = await projectApi.getProjects();
        setProjects(result.data.result);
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
      const res = await projectApi.deleteProject(id);
      message.success(res.message);
      setProjects((prev) => prev.filter((project) => project.id !== id));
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
            <Link to={ROUTES.PROJECT_CREATE}>Thêm dự án mới</Link>
          </Button>
        </div>
      </section>
      <section className="mt-4">
        <ProjectList
          data={projects}
          loading={loading}
          onDelete={handleDelete}
        />
      </section>
    </>
  );
}
