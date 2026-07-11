export interface PreviewCSVResponse {
  uploadId: string;
  totalRows: number;
  preview: Record<string, string>[];
}
