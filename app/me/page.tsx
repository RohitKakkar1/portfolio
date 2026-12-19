import type { Metadata } from "next";
import PageShell from "@/components/home/PageShell";
import Personal from "@/components/sections/Personal";

export const metadata: Metadata = {
  title: "Me · Rohit Kakkar",
  description: "Rohit Kakkar outside of work.",
};

export default function MePage() {
  return (
    <PageShell>
      <Personal />
    </PageShell>
  );
}
