import type { ReactNode } from "react";
import {
  MENU_PROJECT_MANAGEMENT,
  MENU_SYSTEM_MANAGER,
} from "~/constant/MenuRoutes";
import { ROUTES } from "~/constant/Routes";
import DefaultLayout from "~/layouts/DefaultLayout/DefaultLayout";
import Dashboard from "~/pages/Dashboard/Dashboard";
import Login from "~/pages/Login/Login";
import Project from "~/pages/Project/Project";
import ProjectCategory from "~/pages/ProjectCategory/ProjectCategory";
import ProjectCategoryCreate from "~/pages/ProjectCategoryCreate/ProjectCategoryCreate";
import ProjectCategoryEdit from "~/pages/ProjectCategoryEdit/ProjectCategoryEdit";
import ProjectCreate from "~/pages/ProjectCreate/ProjectCreate";
import ProjectEdit from "~/pages/ProjectEdit/ProjectEdit";
import SystemBasicConfig from "~/pages/SystemBasicConfig/SystemBasicConfig";
import SystemBasicConfigCreate from "~/pages/SystemBasicConfigCreate/SystemBasicConfigCreate";
import SystemBasicConfigEdit from "~/pages/SystemBasicConfigEdit/SystemBasicConfigEdit";
import Unauthorized from "~/pages/Unauthorized/Unauthorized";

export interface Menu {
  parentActiveKey: string;
  key: string;
  label: string;
  icon: ReactNode;
  path: string;
  children?: Menu[];
}

export interface Breadcrumb {
  title: string;
  path?: string;
}

export interface RouteConfig {
  path: string;
  name: string;
  title: string;
  component: any;
  private: boolean;
  layout: any | null;

  group?: string;
  permissions?: any[];
  menus?: Menu[];
  breadcrumb?: Breadcrumb[];
}

export const routesConfig: RouteConfig[] = [
  {
    path: ROUTES.LOGIN,
    name: "login",
    title: "login",
    component: Login,
    private: false,
    layout: null,
  },
  {
    path: ROUTES.UNAUTHORIZED,
    name: "unauthorized",
    title: "Unauthorized",
    component: Unauthorized,
    private: true,
    layout: null,
  },
  {
    path: ROUTES.DASHBOARD,
    name: "dashboard",
    title: "Dashboard",
    component: Dashboard,
    private: true,
    layout: DefaultLayout,
    group: "dashboard",
  },
  {
    path: ROUTES.SYSTEM_BASIC_CONFIG,
    name: "system_basic_config",
    title: "System Basic Config",
    component: SystemBasicConfig,
    private: true,
    layout: DefaultLayout,
    group: "system_basic_config",
    menus: MENU_SYSTEM_MANAGER,
  },
  {
    path: ROUTES.SYSTEM_BASIC_CONFIG_CREATE,
    name: "system_basic_config_create",
    title: "System Basic Config Create",
    component: SystemBasicConfigCreate,
    private: true,
    layout: DefaultLayout,
    group: "system_basic_config",
    menus: MENU_SYSTEM_MANAGER,
  },
  {
    path: ROUTES.SYSTEM_BASIC_CONFIG_EDIT,
    name: "system_basic_config_edit",
    title: "System Basic Config Edit",
    component: SystemBasicConfigEdit,
    private: true,
    layout: DefaultLayout,
    group: "system_basic_config",
    menus: MENU_SYSTEM_MANAGER,
  },
  {
    path: ROUTES.SYSTEM_BASIC_CONFIG_EDIT,
    name: "system_basic_config_edit",
    title: "System Basic Config Edit",
    component: SystemBasicConfigEdit,
    private: true,
    layout: DefaultLayout,
    group: "system_basic_config",
    menus: MENU_SYSTEM_MANAGER,
  },
  {
    path: ROUTES.PROJECT_CATEGORY_MANAGEMENT,
    name: "project_category_management",
    title: "Project Category Management",
    component: ProjectCategory,
    private: true,
    layout: DefaultLayout,
    group: "project_category_management",
    menus: MENU_PROJECT_MANAGEMENT,
  },
  {
    path: ROUTES.PROJECT_CATEGORY_MANAGEMENT_CREATE,
    name: "project_category_management_create",
    title: "Project Category Management Create",
    component: ProjectCategoryCreate,
    private: true,
    layout: DefaultLayout,
    group: "project_category_management",
    menus: MENU_PROJECT_MANAGEMENT,
  },
  {
    path: ROUTES.PROJECT_CATEGORY_MANAGEMENT_EDIT,
    name: "project_category_management_edit",
    title: "Project Category Management Edit",
    component: ProjectCategoryEdit,
    private: true,
    layout: DefaultLayout,
    group: "project_category_management",
    menus: MENU_PROJECT_MANAGEMENT,
  },
  {
    path: ROUTES.PROJECT_MANAGEMENT,
    name: "project_management",
    title: "Project Management",
    component: Project,
    private: true,
    layout: DefaultLayout,
    group: "project_management",
    menus: MENU_PROJECT_MANAGEMENT,
  },
  {
    path: ROUTES.PROJECT_CREATE,
    name: "project_create",
    title: "Project Create",
    component: ProjectCreate,
    private: true,
    layout: DefaultLayout,
    group: "project_management",
    menus: MENU_PROJECT_MANAGEMENT,
  },
  {
    path: ROUTES.PROJECT_EDIT,
    name: "project_edit",
    title: "Project Edit",
    component: ProjectEdit,
    private: true,
    layout: DefaultLayout,
    group: "project_management",
    menus: MENU_PROJECT_MANAGEMENT,
  },
];
