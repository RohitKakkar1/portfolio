import type { Metadata } from "next";
import PageShell from "@/components/home/PageShell";
import Work from "@/components/home/Work";
import Story from "@/components/home/Story";

export const metadata: Metadata = {
  title: "Work · Rohit Kakkar",
  description: "Archinza and Jio: what I found by talking to users, and what I built because of it.",
};

export default function WorkPage() {
  return (
    <PageShell>
      <Work />
      <Story />
    </PageShell>
  );
}
