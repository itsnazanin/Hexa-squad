
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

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
  const navigate = useNavigate();

  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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

  return (
    <>
      <aside className="flex w-[16%] flex-col justify-between gap-4 bg-white pl-5 py-12 pr-8">

        <div>
          <UserInfo />
          <SidebarMenu />
        </div>

        {/* Logout Button */}
        <button
          type="button"
          onClick={() => setOpenLogoutDialog(true)}
          className="mr-3 mb-12 flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-70"
        >
          <LogOut className="text-red-500" />

          <span className="text-red-500">
            خروج از حساب
          </span>
        </button>

      </aside>

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={openLogoutDialog}
        onOpenChange={(open) => {
          if (!isLoggingOut) {
            setOpenLogoutDialog(open);
          }
        }}
      >
        <DialogContent
          dir="rtl"
          className="sm:max-w-[400px] rounded-2xl bg-white"
        >
          <DialogHeader>
            <DialogTitle className="text-right text-lg font-bold text-[#263238]">
              خروج از حساب کاربری
            </DialogTitle>

            <DialogDescription className="text-right leading-7 text-gray-500">
              آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="flex flex-row justify-center mr-5 gap-5 sm:justify-start">

            {/* Cancel */}
            <button
              type="button"
              onClick={() => setOpenLogoutDialog(false)}
              disabled={isLoggingOut}
              className="rounded-xl border border-gray-200 px-11 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 disabled:opacity-50"
            >
              انصراف
            </button>

            
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-50"
            >
              {isLoggingOut
                ? "در حال خروج..."
                : "بله، خارج می‌شوم"}
            </button>

          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default PannelSidebar;
