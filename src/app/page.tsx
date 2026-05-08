"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useUiSettings } from "@/hooks/useUiSettings";
import type { UiSettings } from "@/hooks/useUiSettings";

export default function Home() {
  const { settings, loading, saveSettings } = useUiSettings();
  const [local, setLocal] = useState<UiSettings>(settings);

  useEffect(() => {
    setLocal(settings);
  }, [settings]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading settings...</p>
      </div>
    );
  }

  const toggle = (key: keyof UiSettings) => {
    setLocal((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex gap-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Home
          </Link>
          <Link href="/page-a" className="text-blue-600 hover:text-blue-800 font-medium">
            Page A
          </Link>
          <Link href="/page-b" className="text-blue-600 hover:text-blue-800 font-medium">
            Page B
          </Link>
          <Link href="/page-c" className="text-blue-600 hover:text-blue-800 font-medium">
            Page C
          </Link>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">UI Controls</h1>
        <div className="space-y-8 max-w-lg">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">Buttons</h2>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-800">
                <input type="checkbox" checked={local.disableButton1} onChange={() => toggle("disableButton1")} />
                Disable Button 1
              </label>
              <label className="flex items-center gap-2 text-gray-800">
                <input type="checkbox" checked={local.disableButton2} onChange={() => toggle("disableButton2")} />
                Disable Button 2
              </label>
              <label className="flex items-center gap-2 text-gray-800">
                <input type="checkbox" checked={local.disableButton3} onChange={() => toggle("disableButton3")} />
                Disable Button 3
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">Text Fields</h2>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-800">
                <input type="checkbox" checked={local.disableField1} onChange={() => toggle("disableField1")} />
                Disable Text Field 1
              </label>
              <label className="flex items-center gap-2 text-gray-800">
                <input type="checkbox" checked={local.disableField2} onChange={() => toggle("disableField2")} />
                Disable Text Field 2
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">Table</h2>
            <label className="flex items-center gap-2 text-gray-800">
              <input type="checkbox" checked={local.hideTable} onChange={() => toggle("hideTable")} />
              Hide table content
            </label>
          </section>

          <button
            onClick={() => saveSettings(local)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save settings
          </button>

          <div className="pt-4">
            <p className="text-gray-600 mb-3">Navigate to test the settings:</p>
            <div className="flex gap-4">
              <Link href="/page-a" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Page A
              </Link>
              <Link href="/page-b" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Page B
              </Link>
              <Link href="/page-c" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Page C
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
