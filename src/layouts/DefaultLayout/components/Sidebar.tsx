import { Menu } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import type { Menu as MenuConfigRoute } from "../../../routes/RouteConfig";
import { isRouteMatch } from "../../../utils/routeUtils";

interface SidebarProps {
  menus: MenuConfigRoute[];
}

export default function Sidebar({ menus }: SidebarProps) {
  const nav = useNavigate();
  const location = useLocation();

  const handleNavigate = (path?: string) => {
    if (path) {
      nav(path);
    }
  };

  if (!menus) {
    return <></>;
  }

  // Tìm selected key dựa trên current path
  const findSelectedKey = () => {
    for (const menuItem of menus) {
      if (menuItem.children) {
        const child = menuItem.children.find((child) =>
          isRouteMatch(child.path, location.pathname)
        );
        if (child) {
          return child.key;
        }
      } else if (isRouteMatch(menuItem.path, location.pathname)) {
        return menuItem.key;
      }
    }
    return undefined;
  };

  // Tìm open key dựa trên selected key
  const findOpenKey = () => {
    for (const menuItem of menus) {
      if (
        menuItem.children?.some((child) =>
          isRouteMatch(child.path, location.pathname)
        )
      ) {
        return menuItem.key;
      }
    }
    return undefined;
  };

  // Map menu items with translation
  const translatedMenu = menus.map((item) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { parentActiveKey, ...itemWithoutParentActiveKey } = item;
    return {
      ...itemWithoutParentActiveKey,
      label: item.label,
      children: item.children?.map((child) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { parentActiveKey: childParentActiveKey, ...childWithoutParentActiveKey } = child;
        return {
          ...childWithoutParentActiveKey,
          label: child.label,
        };
      }),
    };
  });

  return (
    <div
      className="w-[15%] p-4 rounded-tr-lg"
      style={{ backgroundColor: "var(--sidebar-bg)" }}
    >
      <Menu
        className="border-0"
        style={{ backgroundColor: "var(--sidebar-bg)" }}
        key={menus.map((item) => item.key).join("")}
        defaultSelectedKeys={[findSelectedKey() || ""]}
        defaultOpenKeys={[findOpenKey() || ""]}
        items={translatedMenu}
        mode="inline"
        onClick={(e) => {
          const item = menus
            .flatMap((item) => [item, ...(item.children || [])])
            .find((item) => item.key === e.key);
          handleNavigate(item?.path);
        }}
      />
    </div>
  );
}
