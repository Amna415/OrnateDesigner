import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .max(800)
  .refine(
    (value) => value === "" || /^https?:\/\//.test(value) || value.startsWith("/"),
    "Please provide a valid link.",
  );

const requiredUrl = z
  .string()
  .trim()
  .min(1, "An image is required.")
  .refine((value) => /^https?:\/\//.test(value) || value.startsWith("/"), "Please provide a valid image link.");

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters.").max(200),
});

export const INQUIRY_STATUSES = ["new", "pending", "contacted", "approved", "completed"] as const;
export const CONTACT_METHODS = ["Email", "Phone", "WhatsApp"] as const;

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a reachable phone number.")
    .max(30)
    .regex(/^[+()\-\s0-9]+$/, "Phone numbers may only contain digits and + ( ) -"),
  service: z.string().trim().min(2, "Please select a service.").max(120),
  budget: z.string().trim().max(80).optional().default(""),
  location: z.string().trim().max(160).optional().default(""),
  contactMethod: z.enum(CONTACT_METHODS).default("Email"),
  projectDetails: z
    .string()
    .trim()
    .min(20, "Tell us a little more about the project (at least 20 characters).")
    .max(4000),
  source: z.enum(["contact", "quote"]).default("contact"),
  companyWebsite: z.string().max(0, "Spam detected.").optional().default(""),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(INQUIRY_STATUSES).optional(),
  notes: z.string().trim().max(4000).optional(),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "A project title is required.").max(160),
  slug: z.string().trim().max(120).optional(),
  category: z.string().trim().min(2, "Category is required.").max(80),
  projectType: z.string().trim().min(2, "Project type is required.").max(120),
  location: z.string().trim().max(160).optional().default(""),
  status: z.string().trim().max(60).optional().default("Concept"),
  year: z.coerce.number().int().min(1950).max(2100).nullable().optional(),
  area: z.string().trim().max(80).optional().default(""),
  clientName: z.string().trim().max(160).optional().default(""),
  summary: z.string().trim().min(10, "Add a short summary.").max(400),
  description: z.string().trim().max(6000).optional().default(""),
  coverImage: requiredUrl,
  coverAlt: z.string().trim().max(200).optional().default(""),
  gallery: z.array(z.object({ url: requiredUrl, alt: z.string().trim().max(200).default("") })).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  isConcept: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "A service title is required.").max(160),
  slug: z.string().trim().max(120).optional(),
  tagline: z.string().trim().max(240).optional().default(""),
  description: z.string().trim().min(20, "Describe the service.").max(6000),
  benefits: z.array(z.string().trim().max(240)).max(12).default([]),
  process: z
    .array(z.object({ title: z.string().trim().max(120), description: z.string().trim().max(800) }))
    .max(10)
    .default([]),
  imageUrl: requiredUrl,
  imageAlt: z.string().trim().max(200).optional().default(""),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  published: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2, "A name is required.").max(120),
  role: z.string().trim().max(160).optional().default(""),
  quote: z.string().trim().min(20, "The testimonial is a little short.").max(1200),
  imageUrl: optionalUrl.optional().default(""),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  kind: z.enum(["subscription", "message"]).default("subscription"),
});

export const settingsSchema = z.object({
  studioName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().max(160),
  heroEyebrow: z.string().trim().max(160),
  heroHeadline: z.string().trim().min(4, "Add a hero headline.").max(200),
  heroSubline: z.string().trim().max(400),
  heroImage: requiredUrl,
  heroVideoUrl: optionalUrl,
  introTitle: z.string().trim().max(200),
  introBody: z.string().trim().max(2000),
  aboutStory: z.string().trim().max(4000),
  vision: z.string().trim().max(1200),
  mission: z.string().trim().max(1200),
  philosophy: z.string().trim().max(1200),
  approach: z.string().trim().max(2000),
  email: z.string().trim().email("Enter a valid studio email.").max(160),
  phone: z.string().trim().max(40),
  whatsapp: z.string().trim().max(40),
  address: z.string().trim().max(400),
  studioHours: z.string().trim().max(200),
  instagram: optionalUrl,
  tiktok: optionalUrl,
  facebook: optionalUrl,
  seoTitle: z.string().trim().max(200),
  seoDescription: z.string().trim().max(400),
  ogImage: optionalUrl,
  announcement: z.string().trim().max(200),
  stats: z
    .array(z.object({ value: z.string().trim().max(40), label: z.string().trim().max(120) }))
    .max(8)
    .default([]),
  team: z
    .array(
      z.object({
        name: z.string().trim().max(120),
        role: z.string().trim().max(160),
        bio: z.string().trim().max(800),
        imageUrl: optionalUrl,
      }),
    )
    .max(12)
    .default([]),
});

export const mediaSchema = z.object({
  url: requiredUrl,
  publicId: z.string().trim().max(300).optional().default(""),
  resourceType: z.enum(["image", "video"]).default("image"),
  format: z.string().trim().max(20).optional().default(""),
  alt: z.string().trim().max(200).optional().default(""),
  width: z.coerce.number().int().optional().nullable(),
  height: z.coerce.number().int().optional().nullable(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
