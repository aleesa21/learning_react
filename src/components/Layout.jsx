import { Outlet } from "react-router";
import Header from "./header";
import Sidebar from "./sidebar";

export default function Layout({ children }) {
  return (
    <>
      <div className="main">
        <Header />
        <div className="content">
          <Sidebar />
          <div className="page-content">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}
