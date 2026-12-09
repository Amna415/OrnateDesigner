
import {
  connectDB,
  getCollection,
} from "@/db";

import type {
  ContactMessage,
  Inquiry,
  Project,
  Service,
  Testimonial,
  WebsiteSettings,
} from "@/db/schema";

import { ensureSeeded } from "@/lib/seed";

export const DEFAULT_SETTINGS: WebsiteSettings = {
  id: 1,
  studioName: "Ornate Designs",
  tagline: "Interior Architecture, Design & Visualisation",
  heroEyebrow: "Ornate Designs · Interior Architecture · Visualisation",
  heroHeadline: "Spaces composed with quiet confidence.",
  heroSubline:
    "A design studio for interiors, architecture and visualisation — shaping calm, carefully detailed spaces for living and working.",
  heroImage:
    "https://images.pexels.com/photos/34378030/pexels-photo-34378030.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2000",
  heroVideoUrl: "",
  introTitle: "Design that begins with listening.",
  introBody:
    "Ornate Designs is a multidisciplinary studio working across interiors, architecture, landscapes and 3D visualisation. We design slowly at the start and decisively at the end.",
  aboutStory:
    "Ornate Designs works with private clients, families and small businesses to design spaces that feel considered rather than decorated.",
  vision:
    "To make thoughtful, enduring design accessible to clients who care about how a space feels, not only how it photographs.",
  mission:
    "To design and deliver spaces through close collaboration, rigorous drawing and honest communication.",
  philosophy:
    "A space should feel inevitable — as though it could not have been arranged any other way.",
  approach:
    "Every engagement starts with a written brief and a measured survey. We present two or three clear directions, agree the way forward, then develop it through drawings, samples and renders.",
  email: "studio@ornatedesigns.pk",
  phone: "+92 300 000 0000",
  whatsapp: "+92 300 000 0000",
  address: "Studio visits by appointment · Pakistan",
  studioHours: "Monday – Saturday · 10:00 – 19:00 (PKT)",
  instagram: "https://www.instagram.com/ornatedesigns.pk/",
  tiktok: "https://www.tiktok.com/@ornatedesigns.pk",
  facebook: "https://www.facebook.com/ornatedesignspk",
  seoTitle: "Ornate Designs — Interior Architecture & Design Studio",
  seoDescription:
    "Ornate Designs is a design studio working across interior design, architecture, exterior design, landscape design and 3D architectural visualisation.",
  ogImage:
    "https://images.pexels.com/photos/34378030/pexels-photo-34378030.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200",
  announcement: "",
  stats: [],
  team: [],
  updatedAt: new Date(),
};

// Escape special regex characters so search text is treated literally.
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getSettings(): Promise<WebsiteSettings> {
  await ensureSeeded();

  try {
    const collection = await getCollection("websiteSettings");
    const row = await collection.findOne({ id: 1 });

    return (row as unknown as WebsiteSettings) ?? DEFAULT_SETTINGS;
  } catch (error) {
    console.error(
      "[data] settings unavailable:",
      error instanceof Error ? error.message : error
    );

    return DEFAULT_SETTINGS;
  }
}

export async function getServices(
  options?: { includeDrafts?: boolean }
): Promise<Service[]> {
  await ensureSeeded();

  try {
    const collection = await getCollection("services");

    const filter = options?.includeDrafts
      ? {}
      : { published: true };

    const rows = await collection
      .find(filter)
      .sort({ sortOrder: 1, id: 1 })
      .toArray();

    return rows as unknown as Service[];
  } catch (error) {
    console.error("[data] services unavailable:", error);
    return [];
  }
}

export async function getServiceBySlug(
  slug: string
): Promise<Service | null> {
  await ensureSeeded();

  try {
    const collection = await getCollection("services");

    const row = await collection.findOne({
      slug,
      published: true,
    });

    return (row as unknown as Service) ?? null;
  } catch {
    return null;
  }
}

export async function getProjects(options?: {
  includeDrafts?: boolean;
  category?: string;
  search?: string;
  limit?: number;
}): Promise<Project[]> {
  await ensureSeeded();

  try {
    const collection = await getCollection("projects");

    const filter: Record<string, unknown> = {};

    if (!options?.includeDrafts) {
      filter.published = true;
    }

    if (options?.category && options.category !== "All") {
      filter.category = options.category;
    }

    if (options?.search?.trim()) {
      const searchRegex = new RegExp(
        escapeRegex(options.search.trim()),
        "i"
      );

      filter.$or = [
        { title: searchRegex },
        { summary: searchRegex },
        { location: searchRegex },
        { category: searchRegex },
        { projectType: searchRegex },
      ];
    }

    let query = collection
      .find(filter)
      .sort({ sortOrder: 1, id: -1 });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const rows = await query.toArray();

    return rows as unknown as Project[];
  } catch (error) {
    console.error("[data] projects unavailable:", error);
    return [];
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getProjects();

  const featured = all.filter((project) => project.featured);

  return (featured.length ? featured : all).slice(0, 4);
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | null> {
  await ensureSeeded();

  try {
    const collection = await getCollection("projects");

    const row = await collection.findOne({
      slug,
      published: true,
    });

    return (row as unknown as Project) ?? null;
  } catch {
    return null;
  }
}

export async function getRelatedProjects(
  project: Project,
  limit = 3
): Promise<Project[]> {
  await ensureSeeded();

  try {
    const collection = await getCollection("projects");

    const rows = await collection
      .find({
        published: true,
        id: { $ne: project.id },
        category: project.category,
      })
      .sort({ sortOrder: 1, id: -1 })
      .limit(limit)
      .toArray();

    return rows as unknown as Project[];
  } catch {
    return [];
  }
}

export async function getTestimonials(
  includeDrafts = false
): Promise<Testimonial[]> {
  await ensureSeeded();

  try {
    const collection = await getCollection("testimonials");

    const filter = includeDrafts
      ? {}
      : { published: true };

    const rows = await collection
      .find(filter)
      .sort({ sortOrder: 1, id: -1 })
      .toArray();

    return rows as unknown as Testimonial[];
  } catch {
    return [];
  }
}

export async function getInquiries(
  status?: string
): Promise<Inquiry[]> {
  await ensureSeeded();

  try {
    const collection = await getCollection("inquiries");

    const filter =
      status && status !== "all"
        ? { status }
        : {};

    const rows = await collection
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    return rows as unknown as Inquiry[];
  } catch {
    return [];
  }
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  await ensureSeeded();

  try {
    const collection = await getCollection("contactMessages");

    const rows = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return rows as unknown as ContactMessage[];
  } catch {
    return [];
  }
}

export async function getDashboardStats() {
  await ensureSeeded();

  try {
    const database = await connectDB();

    const projects = database.collection("projects");
    const services = database.collection("services");
    const inquiries = database.collection("inquiries");
    const testimonials = database.collection("testimonials");
    const contactMessages = database.collection("contactMessages");

    const [
      projectCount,
      serviceCount,
      inquiryCount,
      newCount,
      publishedProjects,
      testimonialCount,
      messageCount,
      recentRows,
      statusRows,
    ] = await Promise.all([
      projects.countDocuments(),
      services.countDocuments(),
      inquiries.countDocuments(),
      inquiries.countDocuments({ status: "new" }),
      projects.countDocuments({ published: true }),
      testimonials.countDocuments(),
      contactMessages.countDocuments(),

      inquiries
        .find({})
        .sort({ createdAt: -1 })
        .limit(6)
        .toArray(),

      inquiries
        .aggregate([
          {
            $group: {
              _id: "$status",
              count: { $sum: 1 },
            },
          },
          {
            $sort: { _id: 1 },
          },
        ])
        .toArray(),
    ]);

    const recent = recentRows as unknown as Inquiry[];

    const byStatus = statusRows.map((row) => ({
      status: String(row._id ?? ""),
      count: Number(row.count ?? 0),
    }));

    return {
      projects: projectCount,
      publishedProjects,
      services: serviceCount,
      inquiries: inquiryCount,
      newInquiries: newCount,
      testimonials: testimonialCount,
      messages: messageCount,
      recent,
      byStatus,
    };
  } catch (error) {
    console.error("[data] dashboard stats unavailable:", error);

    return {
      projects: 0,
      publishedProjects: 0,
      services: 0,
      inquiries: 0,
      newInquiries: 0,
      testimonials: 0,
      messages: 0,
      recent: [] as Inquiry[],
      byStatus: [] as { status: string; count: number }[],
    };
  }
}

export {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  BUDGET_RANGES,
} from "@/lib/constants";

export function serviceOptions(list: Service[]): string[] {
  if (list.length === 0) {
    return [
      "Interior Design",
      "Architecture Design",
      "3D Visualisation",
    ];
  }

  return list.map((service) => service.title);
}

export function formatDate(
  value: Date | string | null | undefined
): string {
  if (!value) return "—";

  const date = typeof value === "string"
    ? new Date(value)
    : value;

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(
  value: Date | string | null | undefined
): string {
  if (!value) return "—";

  const date = typeof value === "string"
    ? new Date(value)
    : value;

  return `${formatDate(date)} · ${date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}
