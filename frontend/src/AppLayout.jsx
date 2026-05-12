import { Outlet } from "react-router-dom";
import Sidebar from "./navbar";
import Header from "./header";

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden"> 
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-auto">
        <Header className="sticky top-0 z-10" />
        <div className="flex-1 bg-gray-50 pl-4 pr-12 pt-12 pb-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
}