"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Settings saved for ${name}`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block mb-1">User Name</label>

          <input
            type="text"
            className="border p-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <button type="submit" className="bg-black text-white px-4 py-2">
          Save Settings
        </button>
      </form>
    </div>
  );
}
