import { PlusOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { systemConfigApi } from "~/apis/SystemBasicConfigApi/SystemBasicConfigApi";
import { ROUTES } from "~/constant/Routes";
import SystemBasicConfigList from "~/pages/SystemBasicConfig/components/SystemBasicConfigList/SystemBasicConfigList";
import type { ApiErrorResponse } from "~/types/ApiErrorResponse";
import type { SystemConfig } from "~/types/SystemConfig";

export default function SystemBasicConfig() {
  const [systemBasicConfig, setSystemBasicConfig] = useState<SystemConfig[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const f = async () => {
      setLoading(true);
      try {
        const result = await systemConfigApi.getSystemBasicConfig();
        setSystemBasicConfig(result.data);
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

  return (
    <>
      <section>
        <div className="flex justify-end">
          <Button icon={<PlusOutlined />} type="primary">
            <Link to={ROUTES.SYSTEM_BASIC_CONFIG_CREATE}>Thêm cấu hình</Link>
          </Button>
        </div>
      </section>

      <section className="mt-4">
        <SystemBasicConfigList data={systemBasicConfig} loading={loading} />
      </section>
    </>
  );
}
