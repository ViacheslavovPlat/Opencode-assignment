"use client";

import { useState, useEffect, useCallback } from "react";

export type UiSettings = {
  disableButton1: boolean;
  disableButton2: boolean;
  disableButton3: boolean;
  disableField1: boolean;
  disableField2: boolean;
  hideTable: boolean;
};

const defaultSettings: UiSettings = {
  disableButton1: false,
  disableButton2: false,
  disableButton3: false,
  disableField1: false,
  disableField2: false,
  hideTable: false,
};

export function useUiSettings() {
  const [settings, setSettings] = useState<UiSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object" && "disableButton1" in data) {
          setSettings(data as UiSettings);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const saveSettings = useCallback(async (newSettings: UiSettings) => {
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSettings),
    });
    setSettings(newSettings);
  }, []);

  return { settings, loading, saveSettings };
}
