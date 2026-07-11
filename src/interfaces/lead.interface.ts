export interface LeadAttributes {
  id: string;
  created_at?: Date;
  name?: string;
  email?: string;
  country_code?: string;
  mobile_without_country_code?: string;
  company?: string;
  city?: string;
  state?: string;
  country?: string;
  lead_owner?: string;
  crm_status?: string;
  crm_note?: string;
  data_source?: string;
  possession_time?: string;
  description?: string;
  raw_data?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

export type LeadCreationAttributes = Omit<
  LeadAttributes,
  "id" | "createdAt" | "updatedAt"
>;
