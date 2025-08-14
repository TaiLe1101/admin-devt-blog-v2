import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Space, Table, type TableProps } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "~/constant/Routes";
import type { ProjectCategory } from "~/types/ProjectCategory";

export interface ProjectCategoryListProps {
  data: ProjectCategory[];
  loading: boolean;
  onDelete?: (id: number) => void | Promise<void>;
}

export default function ProjectCategoryList({
  data,
  loading,
  onDelete,
}: ProjectCategoryListProps) {
  const [openConfirmDelete, setOpenConfirmDelete] = useState<Record<number, boolean>>({});
  const [confirmDeleteLoading, setConfirmDeleteLoading] = useState<Record<number, boolean>>({});

  const showPopconfirm = (id: number) => {
    setOpenConfirmDelete(prev => ({ ...prev, [id]: true }));
  };

  const handleOk = async (id: number) => {
    setConfirmDeleteLoading(prev => ({ ...prev, [id]: true }));

    try {
      await onDelete?.(id);
    } finally {
      setOpenConfirmDelete(prev => ({ ...prev, [id]: false }));
      setConfirmDeleteLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleCancel = (id: number) => {
    setOpenConfirmDelete(prev => ({ ...prev, [id]: false }));
  };

  const columns: TableProps<ProjectCategory>["columns"] = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Tên danh mục",
      dataIndex: "name",
    },
    {
      title: "Slug",
      dataIndex: "slug",
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      render: (text) => text || "Không có mô tả",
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
            <Link
              to={ROUTES.PROJECT_CATEGORY_MANAGEMENT_EDIT.replace(
                ":id",
                record.id.toString()
              )}
            >
              Chỉnh sửa
            </Link>
          </Button>
          <Popconfirm
            title="Xóa!"
            description="Bạn có chắc chắn muốn xóa danh mục này?"
            onConfirm={() => handleOk(record.id)}
            open={openConfirmDelete[record.id] || false}
            okButtonProps={{ loading: confirmDeleteLoading[record.id] || false }}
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
    <Table<ProjectCategory>
      rowKey="id"
      columns={columns}
      dataSource={data}
      loading={loading}
    />
  );
}
