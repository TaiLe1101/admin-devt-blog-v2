import {
  BorderInnerOutlined,
  ChromeOutlined,
  GlobalOutlined,
  ImportOutlined,
  InboxOutlined,
  PicCenterOutlined,
  PicLeftOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import type { Menu } from "../routes/RouteConfig";
import { ROUTES } from "./Routes";

export const MENU_SYSTEM_MANAGER: Menu[] = [
  {
    parentActiveKey: "system_basic_config",
    key: "GROUP_SETTING_WEBSITE",
    label: "Quản lý hệ thống",
    path: "#",
    icon: <ChromeOutlined />,
    children: [
      {
        parentActiveKey: "system_basic_config",
        key: ROUTES.SYSTEM_BASIC_CONFIG,
        label: "Cấu hình hệ thống",
        path: ROUTES.SYSTEM_BASIC_CONFIG,
        icon: <SettingOutlined />,
      },
      {
        parentActiveKey: "system_basic_config",
        key: ROUTES.SYSTEM_BASIC_CONFIG_CREATE,
        label: "Thêm mới cấu hình hệ thống",
        path: ROUTES.SYSTEM_BASIC_CONFIG_CREATE,
        icon: <SettingOutlined />,
      },
    ],
  },
];

export const MENU_PROJECT_MANAGEMENT: Menu[] = [
  {
    parentActiveKey: "project_management",
    key: "GROUP_PROJECT_MANAGEMENT",
    label: "Quản lý dự án",
    path: "#",
    icon: <GlobalOutlined />,
    children: [
      {
        parentActiveKey: "project_management",
        key: ROUTES.PROJECT_MANAGEMENT,
        label: "Quản lý dự án",
        path: ROUTES.PROJECT_MANAGEMENT,
        icon: <InboxOutlined />,
      },
      {
        parentActiveKey: "project_management",
        key: ROUTES.PROJECT_CREATE,
        label: "Thêm mới dự án",
        path: ROUTES.PROJECT_CREATE,
        icon: <ImportOutlined />,
      },
    ],
  },
  {
    parentActiveKey: "project_category_management",
    key: "GROUP_PROJECT_CATEGORY",
    label: "Quản lý danh mục dự án",
    path: "#",
    icon: <PicLeftOutlined />,
    children: [
      {
        parentActiveKey: "project_category_management",
        key: ROUTES.PROJECT_CATEGORY_MANAGEMENT,
        label: "Quản lý danh mục dự án",
        path: ROUTES.PROJECT_CATEGORY_MANAGEMENT,
        icon: <PicCenterOutlined />,
      },
      {
        parentActiveKey: "project_category_management",
        key: ROUTES.PROJECT_CATEGORY_MANAGEMENT_CREATE,
        label: "Thêm mới danh mục dự án",
        path: ROUTES.PROJECT_CATEGORY_MANAGEMENT_CREATE,
        icon: <BorderInnerOutlined />,
      },
    ],
  },
];
