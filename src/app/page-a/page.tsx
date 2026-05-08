"use client";

import { useUiSettings } from "@/hooks/useUiSettings";
import PageLayout from "@/components/PageLayout";
import ReuseablePageConten from "@/components/ReuseablePageConten";

export default function PageA() {
  const { settings, loading } = useUiSettings();

  const tableData = [
    { id: 1, name: "Alpha", status: "Active" },
    { id: 2, name: "Beta", status: "Inactive" },
    { id: 3, name: "Gamma", status: "Active" },
  ];

  return (
    <PageLayout title="Page A">
      {loading ? (
        <p>Loading settings...</p>
      ) : (
        <ReuseablePageConten
          pageName="Page A"
          actionsTitle="Actions"
          buttonLabels={["Action 1", "Action 2", "Action 3"]}
          placeholder1="Enter text 1"
          placeholder2="Enter text 2"
          tableTitle="Data Table"
          columns={["ID", "Name", "Status"]}
          data={tableData}
          disabledButtons={[
            settings.disableButton1,
            settings.disableButton2,
            settings.disableButton3,
          ]}
          disabledFields={[settings.disableField1, settings.disableField2]}
          hideTable={settings.hideTable}
        />
      )}
    </PageLayout>
  );
}
