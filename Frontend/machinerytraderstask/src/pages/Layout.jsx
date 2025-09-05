import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const Layout = () => {
  return (
    <div>
      <Header /> 
      <main className="pt-8 px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
