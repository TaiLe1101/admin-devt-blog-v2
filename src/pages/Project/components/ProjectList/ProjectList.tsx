import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Space, Table, type TableProps } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "~/constant/Routes";
import type { Project } from "~/types/Project";

export interface ProjectListProps {
  data: Project[];
  loading: boolean;
  onDelete?: (id: number) => void | Promise<void>;
}

export default function ProjectList({
  data,
  loading,
  onDelete,
}: ProjectListProps) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [deleteing, setDeleteing] = useState<Record<number, boolean>>({});

  const showPopconfirm = (id: number) => {
    setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOk = async (id: number) => {
    setDeleteing((prev) => ({ ...prev, [id]: true }));

    try {
      await onDelete?.(id);
    } finally {
      setOpen((prev) => ({ ...prev, [id]: false }));
      setDeleteing((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleCancel = (id: number) => {
    setOpen((prev) => ({ ...prev, [id]: false }));
  };

  const columns: TableProps<Project>["columns"] = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Tên dự án",
      dataIndex: "name",
    },
    {
      title: "Slug",
      dataIndex: "slug",
    },
    {
      title: "Mô tả ngắn",
      dataIndex: "shortDescription",
    },
    {
      title: "Danh mục",
      dataIndex: "categoryId",
      render: (_, record) => {
        return record.category?.name || "Không có danh mục";
      },
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      render: (date) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Ngày cập nhật",
      dataIndex: "updatedAt",
      render: (date) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} type="primary">
            <Link to={ROUTES.PROJECT_EDIT.replace(":id", record.id.toString())}>
              Chỉnh sửa
            </Link>
          </Button>
          <Popconfirm
            title="Xóa!"
            description="Bạn có chắc chắn muốn xóa danh mục này?"
            onConfirm={() => handleOk(record.id)}
            open={open[record.id] || false}
            okButtonProps={{ loading: deleteing[record.id] || false }}
            onCancel={() => handleCancel(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button
              icon={<DeleteOutlined />}
              type="primary"
              danger
              onClick={() => showPopconfirm(record.id)}
            >
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table<Project>
      rowKey="id"
      columns={columns}
      dataSource={data}
      loading={loading}
    />
  );
}
