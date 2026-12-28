import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DemoCheckout } from "@/components/demo-checkout";
import { getApprovedMenuItem } from "@/lib/menu-item";

export const instant = false;

export default function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<div className="menu-detail-loading">Loading...</div>}>
      <CheckoutContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CheckoutContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const item = await getApprovedMenuItem(id);
  if (!item) notFound();

  const deliveryDate =
    typeof query.date === "string" ? query.date : undefined;
  const address =
    typeof query.address === "string" ? query.address : undefined;
  const instructions =
    typeof query.instructions === "string" ? query.instructions : undefined;

  return (
    <DemoCheckout
      item={item}
      deliveryDate={deliveryDate}
      address={address}
      instructions={instructions}
    />
  );
}
