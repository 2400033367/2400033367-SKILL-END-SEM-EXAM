import React from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Marks from "./components/Marks";
import Courses from "./components/Courses";
import Notifications from "./components/Notifications";

export default function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <div className="p-4 grid gap-4 grid-cols-1 md:grid-cols-3">
          <Marks />
          <Courses />
          <Notifications />
        </div>
      </div>
    </div>
  );
}
