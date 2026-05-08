"use client";

import { useState, useEffect, useRef } from "react";

type ReuseablePageContenProps = {
  actionsTitle: string;
  buttonLabels: string[];
  placeholder1: string;
  placeholder2: string;
  tableTitle: string;
  columns: string[];
  data: Record<string, unknown>[];
  pageName: string;
  disabledButtons: boolean[];
  disabledFields: boolean[];
  hideTable: boolean;
};

export default function ReuseablePageConten({
  actionsTitle,
  buttonLabels,
  placeholder1,
  placeholder2,
  tableTitle,
  columns,
  data,
  pageName,
  disabledButtons,
  disabledFields,
  hideTable,
}: ReuseablePageContenProps) {
  const [field1, setField1] = useState("");
  const [field2, setField2] = useState("");

  const hasError = field1 === "ERROR" || field2 === "ERROR";
  const loggedRef = useRef(false);

  useEffect(() => {
    if (field1 === "ERROR" && !loggedRef.current) {
      loggedRef.current = true;
      fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: pageName,
          fieldName: placeholder1,
          value: "ERROR",
          message: `ERROR detected in ${placeholder1}`,
        }),
      });
    } else if (field2 === "ERROR" && !loggedRef.current) {
      loggedRef.current = true;
      fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: pageName,
          fieldName: placeholder2,
          value: "ERROR",
          message: `ERROR detected in ${placeholder2}`,
        }),
      });
    } else if (field1 !== "ERROR" && field2 !== "ERROR") {
      loggedRef.current = false;
    }
  }, [field1, field2, pageName, placeholder1, placeholder2]);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold mb-4">{actionsTitle}</h2>
        <div className="flex gap-4">
          {buttonLabels.map((label, index) => {
            const isDisabled = disabledButtons[index] && !hasError;
            return (
              <button
                key={index}
                disabled={isDisabled}
                className={`px-4 py-2 text-white rounded ${
                  hasError
                    ? "bg-red-600 hover:bg-red-700"
                    : isDisabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Input Fields</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder={placeholder1}
            value={field1}
            onChange={(e) => setField1(e.target.value)}
            disabled={disabledFields[0]}
            className={`px-4 py-2 border rounded-lg w-64 ${
              disabledFields[0] ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
          />
          <input
            type="text"
            placeholder={placeholder2}
            value={field2}
            onChange={(e) => setField2(e.target.value)}
            disabled={disabledFields[1]}
            className={`px-4 py-2 border rounded-lg w-64 ${
              disabledFields[1] ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
          />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{tableTitle}</h2>
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              {columns.map((col) => (
                <th key={col} className="border border-gray-300 px-4 py-2 text-left">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          {!hideTable && (
            <tbody>
              {data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((col) => (
                    <td key={col} className="border border-gray-300 px-4 py-2">
                      {String(row[col.toLowerCase()] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </section>
    </div>
  );
}
