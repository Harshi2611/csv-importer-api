import fs from "fs";
import path from "path";

import { PreviewCSVResponse } from "../types/upload.type";
import { chunkArray } from "../utils/chunk";
import { extractCRMRecords } from "./ai.service";
import { parseCSV } from "./csv.service";

export const previewCSV = async (
  filename: string,
): Promise<PreviewCSVResponse> => {
  const filePath = path.join(process.cwd(), "uploads", filename);

  const rows = await parseCSV(filePath);

  return {
    uploadId: filename.replace(".csv", ""),
    totalRows: rows.length,
    preview: rows.slice(0, 10),
  };
};

export const importCSVService = async (uploadId: string) => {
  const filePath = path.join(process.cwd(), "uploads", `${uploadId}.csv`);

  if (!fs.existsSync(filePath)) {
    throw new Error("CSV file not found");
  }

  const rows = await parseCSV(filePath);
  const batches = chunkArray(rows, 20);
  console.log("🚀 ~ :32 ~ importCSVService ~ batches:", batches)
  const importedRecords = [];
  const skippedRecords = [];
  for (const batch of batches) {
    console.log("🚀 ~ :36 ~ importCSVService ~ batch:", batch)
    const aiResponse = await extractCRMRecords(batch);
    console.log("🚀 ~ :38 ~ importCSVService ~ aiResponse:", aiResponse)

    importedRecords.push(...aiResponse.records);
    skippedRecords.push(...aiResponse.records);
  }

  return {
    uploadId,
 
    totalRows: rows.length,

    totalImported: importedRecords.length,

    totalSkipped: skippedRecords.length,

    records: importedRecords,

    skipped: skippedRecords,
  };
};
