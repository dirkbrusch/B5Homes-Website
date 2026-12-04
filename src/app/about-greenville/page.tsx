import type { Metadata } from "next";
import { Redirect } from "@/components/redirect";

export const metadata: Metadata = { title: "Moved", alternates: { canonical: "/greenville" } };

export default function Page() {
  return <Redirect to="/greenville" label="Greenville" />;
}
