import React from "react";

export default function Notifications() {
  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="text-lg font-semibold mb-2">Notifications</h2>
      <ul className="text-sm">
        <li>Exam on Monday</li>
        <li>Project Review tomorrow</li>
        <li>Fee due date extended</li>
      </ul>
    </div>
  );
}
