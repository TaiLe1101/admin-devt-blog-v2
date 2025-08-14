const PRIVATE_ROUTE = {
  DASHBOARD: "/",

  // GROUP SYSTEM CONFIG
  SYSTEM_BASIC_CONFIG: "/system-basic-config",
  SYSTEM_BASIC_CONFIG_EDIT: "/system-basic-config/:id",
  SYSTEM_BASIC_CONFIG_CREATE: "/system-basic-config/create",

  PROJECT_CATEGORY_MANAGEMENT: "/project-category-management",
  PROJECT_CATEGORY_MANAGEMENT_CREATE: "/project-category-management/create",
  PROJECT_CATEGORY_MANAGEMENT_EDIT: "/project-category-management/edit/:id",
  PROJECT_MANAGEMENT: "/project-management",
  PROJECT_CREATE: "/project-management/create",
  PROJECT_EDIT: "/project-management/edit/:id",

  UNAUTHORIZED: "/unauthorized",
};

const PUBLIC_ROUTE = {
  LOGIN: "/login",
};

export const ROUTES = { ...PRIVATE_ROUTE, ...PUBLIC_ROUTE };
