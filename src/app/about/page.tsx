import type { Metadata } from "next";
import { Redirect } from "@/components/redirect";

export const metadata: Metadata = { title: "Moved", alternates: { canonical: "/" } };

export default function Page() {
  return <Redirect to="/" label="the homepage" />;
}
