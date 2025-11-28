import React from "react";

export default function Topbar() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Student Dashboard</h1>
      <button className="md:hidden p-2 bg-blue-700 text-white rounded">Menu</button>
    </header>
  );
}
