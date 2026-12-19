import type { Metadata } from "next";
import { ContactContent } from "./_components/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Chawin Phaikeaw for projects, opportunities, collaborations, or a conversation.",
};

export default function ContactPage() {
  return <ContactContent />;
}
