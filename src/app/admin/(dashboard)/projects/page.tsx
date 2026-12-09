import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import { getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects · Admin", robots: { index: false } };

export default async function AdminProjectsPage() {
  const projects = await getProjects({ includeDrafts: true });
  return (
    <div>
      <AdminPageHeader
        title="Projects"
        description="Add portfolio entries, upload gallery images, control publication and reorder the portfolio. Label concept studies honestly — the public site shows the status badge automatically."
      />
      <ProjectsManager initialProjects={projects} />
    </div>
  );
}
