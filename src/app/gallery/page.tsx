import type { Metadata } from "next";
import { Redirect } from "@/components/redirect";

export const metadata: Metadata = { title: "Moved", alternates: { canonical: "/the-house" } };

export default function Page() {
  return <Redirect to="/the-house" label="The House" />;
}
