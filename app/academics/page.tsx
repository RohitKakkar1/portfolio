import type { Metadata } from "next";
import PageShell from "@/components/home/PageShell";
import CollegeWork from "@/components/home/CollegeWork";

export const metadata: Metadata = {
  title: "Academics · Rohit Kakkar",
  description: "Architecture projects from Rohit Kakkar's B.Arch years.",
};

export default function AcademicsPage() {
  return (
    <PageShell>
      <CollegeWork />
    </PageShell>
  );
}
