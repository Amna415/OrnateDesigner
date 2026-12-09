import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { MessagesManager } from "@/components/admin/SmallManagers";
import { getContactMessages } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Messages · Admin", robots: { index: false } };

export default async function AdminMessagesPage() {
  const messages = await getContactMessages();
  return (
    <div>
      <AdminPageHeader
        title="Messages"
        description="Studio notes subscribers and short messages from the website footer."
      />
      <MessagesManager initialMessages={messages} />
    </div>
  );
}
