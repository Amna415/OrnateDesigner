import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { projects, services } from "@/db/schema";
import { slugify } from "@/lib/http";

async function findProjectSlug(slug: string, excludeId?: number) {
  const rows = await db
    .select({ id: projects.id })
    .from(projects)
    .where(excludeId ? and(eq(projects.slug, slug), ne(projects.id, excludeId)) : eq(projects.slug, slug))
    .limit(1);
  return rows.length > 0;
}

async function findServiceSlug(slug: string, excludeId?: number) {
  const rows = await db
    .select({ id: services.id })
    .from(services)
    .where(excludeId ? and(eq(services.slug, slug), ne(services.id, excludeId)) : eq(services.slug, slug))
    .limit(1);
  return rows.length > 0;
}

export async function uniqueProjectSlug(input: string, excludeId?: number): Promise<string> {
  const base = slugify(input) || `project-${Date.now()}`;
  let candidate = base;
  let counter = 2;
  while (await findProjectSlug(candidate, excludeId)) {
    candidate = `${base}-${counter}`;
    counter += 1;
    if (counter > 60) {
      candidate = `${base}-${Date.now()}`;
      break;
    }
  }
  return candidate;
}

export async function uniqueServiceSlug(input: string, excludeId?: number): Promise<string> {
  const base = slugify(input) || `service-${Date.now()}`;
  let candidate = base;
  let counter = 2;
  while (await findServiceSlug(candidate, excludeId)) {
    candidate = `${base}-${counter}`;
    counter += 1;
    if (counter > 60) {
      candidate = `${base}-${Date.now()}`;
      break;
    }
  }
  return candidate;
}

export function inquiryReference(): string {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `OD-${year}-${random}`;
}
