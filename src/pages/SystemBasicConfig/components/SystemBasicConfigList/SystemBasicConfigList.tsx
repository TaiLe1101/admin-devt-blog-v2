import { EditOutlined } from "@ant-design/icons";
import { Button, Space, Table, type TableProps } from "antd";
import { Link } from "react-router-dom";
import { ROUTES } from "~/constant/Routes";
import type { SystemConfig } from "~/types/SystemConfig";

export interface SystemBasicConfigListProps {
  data: SystemConfig[];
  loading: boolean;
}

export default function SystemBasicConfigList({
  data,
  loading,
}: SystemBasicConfigListProps) {
  const columns: TableProps<SystemConfig>["columns"] = [
    {
      title: "Tên cấu hình",
      dataIndex: "key",
    },
    {
      title: "Giá trị",
      dataIndex: "value",
      render: (value: string) => (
        <div
          className="line-clamp-2"
          dangerouslySetInnerHTML={{ __html: value }}
        />
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record: SystemConfig) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} type="primary">
            <Link
              to={ROUTES.SYSTEM_BASIC_CONFIG_EDIT.replace(
                ":id",
                record.id.toString()
              )}
            >
              Chỉnh sửa
            </Link>
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table<SystemConfig>
      loading={loading}
      columns={columns}
      dataSource={data}
    />
  );
}
