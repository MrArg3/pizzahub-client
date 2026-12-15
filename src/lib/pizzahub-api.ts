export const pizzahubServerUrl =
  process.env.PIZZAHUB_SERVER_URL || "http://localhost:7000";

export function pizzahubApiHeaders(userId: string) {
  return {
    "Content-Type": "application/json",
    "x-pizzahub-api-key": process.env.PIZZAHUB_API_KEY || "",
    "x-user-id": userId,
  };
}