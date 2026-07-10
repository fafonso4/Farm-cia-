import LogsClient from "./LogsClient";
import React from "react";

export default function LogsPage() {
  return (
    <div className="p-6">
      <h1 className="text-white text-2xl font-bold mb-4">Registo de Auditoria</h1>
      <LogsClient />
    </div>
  );
}
