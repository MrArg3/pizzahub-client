import "server-only";

export type BrowseMenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  vendorName: string;
  imageUrl: string;
  featured?: boolean;
};

export async function getApprovedMenuItem(id: string) {
  const serverUrl =
    process.env.PIZZAHUB_SERVER_URL || "http://localhost:7000";
  const response = await fetch(
    `${serverUrl}/api/menu-items/${encodeURIComponent(id)}`,
    { cache: "no-store" },
  );

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error("Unable to load menu item details.");
  }

  return (await response.json()) as BrowseMenuItem;
}
