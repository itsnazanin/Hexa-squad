
import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  LayoutDashboard,
  BookOpen,
  UserRound,
  KeyRound,
  MoreHorizontal,
  LogOut,
} from "lucide-react";

import UserInfo from "./UserInfo";
import SidebarMenu from "./SidebarMenu";

import { useAuth } from "@/components/Auth/AuthContext";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function PannelSidebar() {
  const { logout } = useAuth();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const isRTL = i18n.dir() === "rtl";

  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [openMoreMenu, setOpenMoreMenu] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logout();
      setOpenLogoutDialog(false);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const mobileLinkClass = ({ isActive }) =>
    `flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors ${
      isActive ? "text-[#2196F3]" : "text-gray-500"
    }`;

  return (
    <>
      {/* Sidebar / Mobile Header */}
      <aside className="flex w-full shrink-0 flex-col justify-between gap-4 bg-white px-4 py-4 md:h-dvh md:w-[240px] md:px-5 md:py-10 lg:w-[250px] lg:pl-5 lg:pr-8 lg:py-12">
        <div className="min-w-0">
          <UserInfo />

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <SidebarMenu />
          </div>
        </div>

        {/* Desktop Logout */}
        <button
          type="button"
          onClick={() => setOpenLogoutDialog(true)}
          className="hidden md:flex mr-2 lg:mr-3 mb-6 lg:mb-12 w-fit items-center gap-2 transition-opacity hover:opacity-70"
        >
          <LogOut className="shrink-0 text-red-500" size={20} />
          <span className="whitespace-nowrap text-sm text-red-500 lg:text-base">
            {t("dashboard.sidebar.logout")}
          </span>
        </button>
      </aside>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.06)] md:hidden">
        <nav className="relative flex items-center justify-around px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))]">
          <NavLink
            to="/dashboard"
            end
            className={mobileLinkClass}
            onClick={() => setOpenMoreMenu(false)}
          >
            <LayoutDashboard size={22} />
            <span className="text-[11px] font-medium">
              {t("dashboard.sidebar.dashboard")}
            </span>
          </NavLink>

          <NavLink
            to="/dashboard/courses"
            className={mobileLinkClass}
            onClick={() => setOpenMoreMenu(false)}
          >
            <BookOpen size={22} />
            <span className="text-[11px] font-medium">
              {t("dashboard.sidebar.myCourses")}
            </span>
          </NavLink>

          <NavLink
            to="/dashboard/profile"
            className={mobileLinkClass}
            onClick={() => setOpenMoreMenu(false)}
          >
            <UserRound size={22} />
            <span className="text-[11px] font-medium">
              {t("dashboard.sidebar.profile")}
            </span>
          </NavLink>

          <button
            type="button"
            onClick={() => setOpenMoreMenu((prev) => !prev)}
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors ${
              openMoreMenu ? "text-[#2196F3]" : "text-gray-500"
            }`}
          >
            <MoreHorizontal size={22} />
            <span className="text-[11px] font-medium">
              {t("dashboard.sidebar.more")}
            </span>
          </button>

          {/* More Menu */}
          {openMoreMenu && (
            <div className="absolute bottom-full left-4 right-4 mb-3 rounded-2xl border border-gray-100 bg-white p-2 shadow-lg">
              <NavLink
                to="/dashboard/change-password"
                onClick={() => setOpenMoreMenu(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl p-3 text-sm transition-colors ${
                    isActive
                      ? "bg-blue-50 text-[#2196F3]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                }
              >
                <KeyRound size={19} />
                {t("dashboard.sidebar.changePassword")}
              </NavLink>

              <button
                type="button"
                onClick={() => {
                  setOpenMoreMenu(false);
                  setOpenLogoutDialog(true);
                }}
                className="flex w-full items-center gap-3 rounded-xl p-3 text-sm text-red-500 transition-colors hover:bg-red-50"
              >
                <LogOut size={19} />
                {t("dashboard.sidebar.logout")}
              </button>
            </div>
          )}
        </nav>
      </div>

      {/* Logout Confirmation */}
      <Dialog
        open={openLogoutDialog}
        onOpenChange={(open) => {
          if (!isLoggingOut) setOpenLogoutDialog(open);
        }}
      >
        <DialogContent
          dir={isRTL ? "rtl" : "ltr"}
          className="w-[calc(100%-24px)] rounded-2xl bg-white p-4 sm:w-full sm:max-w-[400px] sm:p-6"
        >
          <DialogHeader className="gap-2">
            <DialogTitle className={`${isRTL ? "text-right" : "text-left"} text-base font-bold text-[#263238] sm:text-lg`}>
              {t("dashboard.sidebar.logoutTitle")}
            </DialogTitle>

            <DialogDescription className={`${isRTL ? "text-right" : "text-left"} text-xs leading-7 text-gray-500 sm:text-sm`}>
              {t("dashboard.sidebar.logoutDescription")}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-start sm:gap-3">
            <button
              type="button"
              onClick={() => setOpenLogoutDialog(false)}
              disabled={isLoggingOut}
              className="w-full rounded-xl border border-gray-200 px-6 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-50 sm:w-auto"
            >
              {t("dashboard.sidebar.cancel")}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-50 sm:w-auto"
            >
              {isLoggingOut
                ? t("dashboard.sidebar.loggingOut")
                : t("dashboard.sidebar.confirmLogout")}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default PannelSidebar