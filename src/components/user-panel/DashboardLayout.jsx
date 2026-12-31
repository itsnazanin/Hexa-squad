import { useEffect } from "react";
import { toast } from "sonner";
import { Outlet } from "react-router-dom";
import PannelSidebar from "./PannelSidebar";
import { useTranslation } from "react-i18next";

function DashboardLayout() {

  const { t } = useTranslation()

    useEffect(() => {
    toast.success(t("profile.welcome"));
     }, [])

     
  return (
    <div className="bg-[#e4f3fd] min-h-dvh md:h-dvh flex flex-col md:flex-row gap-0 md:gap-5 overflow-hidden">

      <PannelSidebar />

      <main className="bg-white rounded-t-2xl md:rounded-2xl flex flex-col flex-1 min-w-0 min-h-0 my-0 md:my-5 md:ml-5 md:mr-0 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout