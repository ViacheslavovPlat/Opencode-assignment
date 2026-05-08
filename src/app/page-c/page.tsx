"use client";

import { useUiSettings } from "@/hooks/useUiSettings";
import PageLayout from "@/components/PageLayout";
import ReuseablePageConten from "@/components/ReuseablePageConten";

export default function PageC() {
  const { settings, loading } = useUiSettings();

  const tableData = [
    { id: 1, task: "Design mockups", priority: "High" },
    { id: 2, task: "Write tests", priority: "Medium" },
    { id: 3, task: "Deploy app", priority: "Low" },
  ];

  return (
    <PageLayout title="Page C">
      {loading ? (
        <p>Loading settings...</p>
      ) : (
        <ReuseablePageConten
          pageName="Page C"
          actionsTitle="Operations"
          buttonLabels={["Operation 1", "Operation 2", "Operation 3"]}
          placeholder1="Task name"
          placeholder2="Assignee"
          tableTitle="Task Table"
          columns={["ID", "Task", "Priority"]}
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
