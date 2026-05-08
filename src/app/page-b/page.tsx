"use client";

import { useUiSettings } from "@/hooks/useUiSettings";
import PageLayout from "@/components/PageLayout";
import ReuseablePageConten from "@/components/ReuseablePageConten";

export default function PageB() {
  const { settings, loading } = useUiSettings();

  const tableData = [
    { id: 1, item: "Widget", quantity: 10 },
    { id: 2, item: "Gadget", quantity: 25 },
    { id: 3, item: "Doohickey", quantity: 5 },
  ];

  return (
    <PageLayout title="Page B">
      {loading ? (
        <p>Loading settings...</p>
      ) : (
        <ReuseablePageConten
          pageName="Page B"
          actionsTitle="Controls"
          buttonLabels={["Control 1", "Control 2", "Control 3"]}
          placeholder1="Search query"
          placeholder2="Filter value"
          tableTitle="Inventory Table"
          columns={["ID", "Item", "Quantity"]}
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
