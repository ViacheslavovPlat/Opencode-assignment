-- CreateTable
CREATE TABLE "UiSetting" (
    "id" SERIAL NOT NULL,
    "disableButton1" BOOLEAN NOT NULL DEFAULT false,
    "disableButton2" BOOLEAN NOT NULL DEFAULT false,
    "disableButton3" BOOLEAN NOT NULL DEFAULT false,
    "disableField1" BOOLEAN NOT NULL DEFAULT false,
    "disableField2" BOOLEAN NOT NULL DEFAULT false,
    "hideTable" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "UiSetting_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ErrorLog" (
    "id" SERIAL NOT NULL,
    "page" TEXT NOT NULL,
    "fieldName" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ErrorLog_pkey" PRIMARY KEY ("id")
);
