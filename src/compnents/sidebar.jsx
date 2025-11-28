import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white p-4 hidden md:block">
      <h2 className="text-2xl font-bold mb-6">Student Panel</h2>
      <ul className="space-y-4">
        <li className="cursor-pointer hover:text-gray-300">Dashboard</li>
        <li className="cursor-pointer hover:text-gray-300">Marks</li>
        <li className="cursor-pointer hover:text-gray-300">Courses</li>
        <li className="cursor-pointer hover:text-gray-300">Notifications</li>
      </ul>
    </aside>
  );
}
