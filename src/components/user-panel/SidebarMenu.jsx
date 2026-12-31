import { LayoutDashboard, UserRound, BookOpen, KeyRound } from "lucide-react";
import SidebarItem from "./SidebarItem";
import { useTranslation } from "react-i18next";

function SidebarMenu() {

  const { t } = useTranslation()

  const menuItems = [
    {
      id: 1,
      title: t("dashboard.sidebar.dashboard"),
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: 2,
      title: t("dashboard.sidebar.profile"),
      path: "/dashboard/profile",
      icon: <UserRound size={20} />,
    },
    {
      id: 3,
      title: t("dashboard.sidebar.myCourses"),
      path: "/dashboard/courses",
      icon: <BookOpen size={20} />,
    },
    {
      id: 4,
      title: t("dashboard.sidebar.changePassword"),
      path: "/dashboard/change-password",
      icon: <KeyRound size={20} />,
    },
  ];

  return (
    <nav className="flex flex-col gap-5">

      {menuItems.map((item) => (
        <SidebarItem
          key={item.id}
          title={item.title}
          path={item.path}
          icon={item.icon}
        />
      ))}

    </nav>
  );
}

export default SidebarMenu;