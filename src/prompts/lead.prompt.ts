export const buildPrompt = (rows: { [key: string]: string }[]) => {
  return `
You are an expert CRM extraction engine.

Your job is to convert CSV records into CRM records.

Rules:

- Return ONLY valid JSON.
- Do not explain anything.
- Skip records without email and mobile.
- Use only these CRM statuses:

GOOD_LEAD_FOLLOW_UP
DID_NOT_CONNECT
BAD_LEAD
SALE_DONE

Return

{
   "records":[]
}

CSV DATA

${JSON.stringify(rows)}
`;
};
