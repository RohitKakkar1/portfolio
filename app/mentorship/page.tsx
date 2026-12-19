import type { Metadata } from "next";
import PageShell from "@/components/home/PageShell";
import Educator from "@/components/sections/Educator";

export const metadata: Metadata = {
  title: "Mentorship · Rohit Kakkar",
  description: "Mentoring, workshops and courses from Rohit Kakkar.",
};

export default function MentorshipPage() {
  return (
    <PageShell>
      <Educator />
    </PageShell>
  );
}
