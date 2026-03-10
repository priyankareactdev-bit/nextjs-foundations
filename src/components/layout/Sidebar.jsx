"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-60 bg-gray-200 p-4 min-h-screen">
      <ul className="space-y-3">
        <li>
          <Link href="/dashboard">Dashboard Home</Link>
        </li>
        <li>
          <Link href="/dashboard/users">Users</Link>
        </li>
        <li>
          <Link href="/dashboard/settings">Settings</Link>
        </li>
      </ul>
    </aside>
  );
}
