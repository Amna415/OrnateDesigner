
import bcrypt from "bcryptjs";
import { connectDB, getCollection } from "@/db";

const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}`;
const pxPng = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.png?auto=compress&cs=tinysrgb&fit=crop&w=${w}`;

const philosophy =
  "We believe a space should feel inevitable — as though it could not have been arranged any other way. Every line, joint, shadow and pause is considered in relation to the people who will live and work within it.";

const serviceSeed = [
  {
    slug: "interior-design",
    title: "Interior Design",
    tagline: "Interiors with proportion, patience and a quiet sense of luxury.",
    description:
      "Complete interior design for homes, apartments and private retreats. We begin with how you actually live — light, movement, storage, ritual — then compose materials, joinery and furnishing around it. Deliverables include spatial layouts, material palettes, custom joinery drawings, lighting design and final styling.",
    benefits: [
      "Tailored spatial layouts rather than catalogue solutions",
      "Curated material and finish palettes",
      "Custom joinery and furniture detailing",
      "Lighting and styling direction",
    ],
    process: [
      { title: "Brief & immersion", description: "We listen, measure and document the way the space is used today." },
      { title: "Concept", description: "Mood, material direction and spatial studies are presented for review." },
      { title: "Design development", description: "Detailed drawings, joinery and finishes are resolved." },
      { title: "Execution support", description: "We coordinate with makers and contractors through to install." },
    ],
    imageUrl: px(6283973),
    imageAlt: "Open plan living and kitchen with natural materials",
    sortOrder: 1,
    published: true,
  },
  {
    slug: "exterior-design",
    title: "Exterior Design",
    tagline: "Facades that hold their own in the landscape.",
    description:
      "Exterior design and facade composition for new builds and renovations. We study orientation, shade, privacy and street presence, then resolve massing, apertures, materials and detailing so the outside reads as thoughtfully as the inside.",
    benefits: [
      "Facade and massing studies",
      "Climate-responsive shading and apertures",
      "Material and texture specification",
      "Entry, boundary and lighting design",
    ],
    process: [
      { title: "Site study", description: "Orientation, views, adjacencies and local climate are mapped." },
      { title: "Massing", description: "Volume and opening studies are developed and compared." },
      { title: "Detail", description: "Materials, junctions, screens and lighting are specified." },
    ],
    imageUrl: px(7031594),
    imageAlt: "Contemporary villa facade with lawn and trees",
    sortOrder: 2,
    published: true,
  },
  {
    slug: "architecture-design",
    title: "Architecture Design",
    tagline: "Considered buildings, from first sketch to final joint.",
    description:
      "Architectural design services for residential and small-scale commercial projects. We develop the brief into a buildable design — planning permissions support, coordinated drawings and documentation — with close attention to daylight, ventilation and long-term durability.",
    benefits: [
      "Brief development and site analysis",
      "Concept and schematic design",
      "Coordinated technical drawings",
      "Consultant and contractor coordination",
    ],
    process: [
      { title: "Feasibility", description: "Site, programme and budget are tested against one another." },
      { title: "Schematic design", description: "Plans, sections and 3D studies establish the design." },
      { title: "Documentation", description: "Drawings and specifications are prepared for construction." },
    ],
    imageUrl: px(34378030),
    imageAlt: "Modern villa with pool and minimalist architecture",
    sortOrder: 3,
    published: true,
  },
  {
    slug: "3d-visualisation",
    title: "3D Architectural Visualisation",
    tagline: "See the atmosphere before a single wall is built.",
    description:
      "Photoreal 3D visualisation for design decisions, client presentations and marketing. We build accurate models from plans, then light and frame them to communicate material, mood and scale — including walkthrough animation where useful.",
    benefits: [
      "Accurate, plan-based modelling",
      "Material and lighting studies",
      "Interior and exterior renders",
      "Animation and walkthrough options",
    ],
    process: [
      { title: "Model", description: "Geometry is built from your drawings or ours." },
      { title: "Light & material", description: "Palette and lighting are tuned to the brief." },
      { title: "Final frames", description: "High-resolution views are rendered and delivered." },
    ],
    imageUrl: px(12441654),
    imageAlt: "Contemporary open plan interior visualisation",
    sortOrder: 4,
    published: true,
  },
  {
    slug: "landscape-design",
    title: "Landscape Design",
    tagline: "Outdoor rooms that extend the architecture.",
    description:
      "Landscape and courtyard design that treats planting, water, paving and shade as part of the building. We plan low-maintenance, climate-appropriate planting and calm, usable outdoor rooms.",
    benefits: [
      "Planting and hardscape planning",
      "Courtyard and terrace layouts",
      "Water and lighting features",
      "Low-maintenance, climate-appropriate species",
    ],
    process: [
      { title: "Survey", description: "Levels, soil, sun path and existing planting are recorded." },
      { title: "Concept", description: "Zones, circulation and planting character are defined." },
      { title: "Planting plan", description: "Species, sizes and irrigation are specified." },
    ],
    imageUrl: px(7031600),
    imageAlt: "Courtyard of a modern residential house in summer",
    sortOrder: 5,
    published: true,
  },
  {
    slug: "residential-design",
    title: "Residential Design",
    tagline: "Homes shaped around the people who live in them.",
    description:
      "End-to-end design for private homes, from single rooms to full residences. We handle layout, joinery, kitchen and bath planning, lighting and furnishing so the whole home feels resolved rather than assembled.",
    benefits: [
      "Full-home or room-by-room scope",
      "Kitchen, bath and wardrobe planning",
      "Furniture sourcing and styling",
      "Turnkey coordination",
    ],
    process: [
      { title: "Discovery", description: "Lifestyle, routines and priorities inform the brief." },
      { title: "Design", description: "Layouts, elevations and palettes are presented." },
      { title: "Delivery", description: "Procurement, installation and final styling." },
    ],
    imageUrl: px(7031406),
    imageAlt: "Contemporary country house with stone and timber facade",
    sortOrder: 6,
    published: true,
  },
  {
    slug: "commercial-design",
    title: "Commercial Design",
    tagline: "Workplaces and retail interiors with clarity and character.",
    description:
      "Commercial interiors for offices, boutique retail, salons and hospitality spaces. Design is aligned to brand, operations and footfall — durable finishes, sensible services coordination and a strong first impression.",
    benefits: [
      "Brand-aligned interior concepts",
      "Operations and flow planning",
      "Durable, commercial-grade specification",
      "Lighting and signage integration",
    ],
    process: [
      { title: "Brand & operations", description: "We map how the business runs and what it must signal." },
      { title: "Concept", description: "Customer journey and interior language are proposed." },
      { title: "Rollout", description: "Documentation and site supervision to handover." },
    ],
    imageUrl: px(8069214),
    imageAlt: "Minimal white building facade with planting",
    sortOrder: 7,
    published: true,
  },
  {
    slug: "space-planning",
    title: "Space Planning & Furniture",
    tagline: "Good planning is the quietest form of luxury.",
    description:
      "Space planning, custom furniture and styling. We test circulation, daylight, storage and proportion before finishes are chosen, and design bespoke pieces that fit the room exactly.",
    benefits: [
      "Circulation and furniture layouts",
      "Custom furniture design",
      "Storage and joinery planning",
      "Art, textile and styling curation",
    ],
    process: [
      { title: "Measured survey", description: "The existing space is documented precisely." },
      { title: "Options", description: "Two or three planning directions are compared." },
      { title: "Detail", description: "Selected furniture and styling are specified." },
    ],
    imageUrl: pxPng(23916869),
    imageAlt: "Living room with suspended fireplace and elegant furniture",
    sortOrder: 8,
    published: true,
  },
];

const projectSeed = [
  {
    slug: "courtyard-house-study",
    title: "Courtyard House Study",
    category: "Residential",
    projectType: "Architecture / Interior",
    location: "Concept study",
    status: "Concept",
    year: null,
    area: "Study",
    summary:
      "An internal study exploring a compact courtyard house — a private, daylit plan wrapped around a planted centre.",
    description:
      "This is an internal design study by the Ornate Designs studio, shared to show our thinking rather than a delivered commission. The plan organises living spaces around a planted courtyard so that every room borrows light and air. Deep reveals, a restrained material palette and a low, horizontal roof line keep the composition calm from the street.",
    coverImage: px(34378030),
    coverAlt: "Modern villa with reflecting pool and crisp horizontal roofline",
    gallery: [
      { url: px(7031595), alt: "Contemporary villa facade against a cloudy sky" },
      { url: px(7031600), alt: "Courtyard of a modern residence in summer" },
      { url: px(6283973), alt: "Open living space with natural finishes" },
    ],
    featured: true,
    published: true,
    isConcept: true,
    sortOrder: 1,
  },
  {
    slug: "quiet-interiors-neutral-living",
    title: "Quiet Interiors",
    category: "Residential",
    projectType: "Interior Design",
    location: "Concept study",
    status: "Concept",
    year: null,
    area: "Study",
    summary:
      "A study in tonal layering: warm greys, pale oak and a single deep accent, held together by soft light.",
    description:
      "An internal material and styling study. We tested how far a room can be reduced without losing warmth — pale oak floors, chalky plaster walls, linen upholstery and a restrained metal accent. The lesson that carries into our client work: comfort comes from texture and light more than from ornament.",
    coverImage: px(12289395, 1400),
    coverAlt: "Minimal living room in neutral tones",
    gallery: [
      { url: pxPng(23916869), alt: "Living room with suspended fireplace" },
      { url: px(12281850), alt: "Living room with grey sofa and coffee table" },
      { url: px(8134752), alt: "Living room opening onto a pool terrace" },
    ],
    featured: true,
    published: true,
    isConcept: true,
    sortOrder: 2,
  },
  {
    slug: "the-long-room",
    title: "The Long Room",
    category: "Residential",
    projectType: "Interior Design",
    location: "Concept study",
    status: "Concept",
    year: null,
    area: "Study",
    summary: "A single long volume divided by light, joinery and level change instead of walls.",
    description:
      "An internal spatial study for an open-plan apartment. Storage, seating and dining bands are arranged along one continuous wall, allowing the room to read as a single generous space while still supporting several activities. The study explores joinery as architecture.",
    coverImage: px(6283973),
    coverAlt: "Spacious interior with modern furniture and daylight",
    gallery: [
      { url: px(12441654), alt: "Contemporary open-plan living area" },
      { url: px(8134752), alt: "Living area with leather seating" },
      { url: px(36353282), alt: "Living room with brown sofa and pendant lights" },
    ],
    featured: true,
    published: true,
    isConcept: true,
    sortOrder: 3,
  },
  {
    slug: "lakeside-villa-massing",
    title: "Lakeside Villa Massing",
    category: "Residential",
    projectType: "Architecture / Exterior",
    location: "Concept study",
    status: "Concept",
    year: null,
    area: "Study",
    summary: "Massing studies for a lakeside retreat: two volumes, one threshold, uninterrupted view.",
    description:
      "An internal massing study for a waterside site. Two low volumes are offset to create a shaded threshold, with the living space rotated toward the view. The study is about editing — removing anything that does not strengthen the relationship between shelter and horizon.",
    coverImage: px(34939808),
    coverAlt: "Mediterranean villa under a golden evening sky",
    gallery: [
      { url: px(17174768), alt: "Modern villa with lush planting" },
      { url: px(7031406), alt: "Stone and timber house facade" },
      { url: px(7031594), alt: "Contemporary villa with lawn and trees" },
    ],
    featured: false,
    published: true,
    isConcept: true,
    sortOrder: 4,
  },
  {
    slug: "atelier-retail-study",
    title: "Atelier Retail Study",
    category: "Commercial",
    projectType: "Commercial Interior",
    location: "Concept study",
    status: "Concept",
    year: null,
    area: "Study",
    summary: "A boutique retail study where display, threshold and material tell the brand story.",
    description:
      "An internal commercial study for a small retail floor. A plaster-toned shell holds a single sculptural display element, while lighting is designed to flatter the product rather than the architecture. The study considers how a compact space can feel generous and unhurried.",
    coverImage: px(8069214),
    coverAlt: "Minimal white facade with planting and strong shadows",
    gallery: [
      { url: px(7031595), alt: "Contemporary building facade" },
      { url: px(12281850), alt: "Interior scene with grey seating" },
    ],
    featured: false,
    published: true,
    isConcept: true,
    sortOrder: 5,
  },
  {
    slug: "terrace-garden-study",
    title: "Terrace Garden Study",
    category: "Landscape",
    projectType: "Landscape Design",
    location: "Concept study",
    status: "Concept",
    year: null,
    area: "Study",
    summary: "An outdoor room study: shade, scent and a soft boundary between paving and planting.",
    description:
      "An internal landscape study for a residential terrace. The palette is climate-appropriate and low-maintenance, with layered planting to filter views and a shallow water channel to cool the air. Seating is arranged around shade rather than the view.",
    coverImage: px(7031600),
    coverAlt: "Landscaped courtyard with modern house",
    gallery: [
      { url: px(17174768), alt: "Villa surrounded by greenery" },
      { url: px(34378030), alt: "Reflecting pool beside a modern villa" },
    ],
    featured: false,
    published: true,
    isConcept: true,
    sortOrder: 6,
  },
];






async function nextId(collectionName: string): Promise<number> {
  const counters = await getCollection("counters");

  const result = await counters.findOneAndUpdate(
    { _id: collectionName } as any,
    { $inc: { sequence: 1 } },
    { upsert: true, returnDocument: "after" }
  );

  return result!.sequence;
}

async function seedAdmin() {
  const admins = await getCollection("admins");

  const email = (
    process.env.ADMIN_EMAIL ?? "admin@ornatedesigns.pk"
  ).toLowerCase();

  const existing = await admins.findOne({ email });

  if (existing) return;

  const password = process.env.ADMIN_PASSWORD ?? "OrnateAdmin2026!";
  const name = process.env.ADMIN_NAME ?? "Ornate Studio Admin";
  const passwordHash = await bcrypt.hash(password, 10);

  const now = new Date();

  await admins.insertOne({
    id: await nextId("admins"),
    name,
    email,
    passwordHash,
    role: "admin",
    createdAt: now,
    updatedAt: now,
  });
}

async function seedSettings() {
  const settings = await getCollection("websiteSettings");

  const existing = await settings.findOne({ id: 1 });

  if (existing) return;

  await settings.insertOne({
    id: 1,
    studioName: "Ornate Designs",
    tagline: "Interior Architecture, Design & Visualisation",
    heroEyebrow: "Ornate Designs · Interior Architecture · Visualisation",
    heroHeadline: "Spaces composed with quiet confidence.",
    heroSubline:
      "A design studio for interiors, architecture and visualisation — shaping calm, carefully detailed spaces for living and working.",
    heroImage: px(34378030, 2000),
    heroVideoUrl: "",
    introTitle: "Design that begins with listening.",
    introBody:
      "Ornate Designs is a multidisciplinary studio working across interiors, architecture, landscapes and 3D visualisation. We design slowly at the start and decisively at the end: understanding how a space will be used, then resolving every material, joint and shadow around that understanding. Each project is led personally, drawn carefully and detailed to be built.",
    aboutStory:
      "Ornate Designs works with private clients, families and small businesses to design spaces that feel considered rather than decorated. Our practice brings interior design, exterior composition, architecture and visualisation into one conversation — so the plan, the materials and the light are decided together instead of being patched together later.\n\nWe work in a calm, structured way: clear briefs, honest budgets and drawings that can actually be built. Where a project needs specialists, we coordinate them. Where a detail needs to be made by hand, we design it.",
    vision:
      "To make thoughtful, enduring design accessible to clients who care about how a space feels, not only how it photographs.",
    mission:
      "To design and deliver spaces through close collaboration, rigorous drawing and honest communication — from the first conversation to the final installation.",
    philosophy,
    approach:
      "Every engagement starts with a written brief and a measured survey. We present ideas in two or three clear directions rather than one fixed answer, agree the direction together, then develop it through drawings, samples and renders. Nothing is ordered, built or installed without the client seeing it first.",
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
    ogImage: px(34378030, 1200),
    announcement: "",
    stats: [],
    team: [],
    updatedAt: new Date(),
  });
}

async function seedCollections() {
  const services = await getCollection("services");
  const projects = await getCollection("projects");

  const serviceCount = await services.countDocuments();

  if (serviceCount === 0) {
    const now = new Date();

    const documents = await Promise.all(
      serviceSeed.map(async (service) => ({
        ...service,
        id: await nextId("services"),
        createdAt: now,
        updatedAt: now,
      }))
    );

    await services.insertMany(documents);
  }

  const projectCount = await projects.countDocuments();

  if (projectCount === 0) {
    const now = new Date();

    const documents = await Promise.all(
      projectSeed.map(async (project) => ({
        ...project,
        id: await nextId("projects"),
        createdAt: now,
        updatedAt: now,
      }))
    );

    await projects.insertMany(documents);
  }
}

type SeedGlobal = typeof globalThis & {
  __ornateSeed?: Promise<void>;
};

export async function ensureSeeded(): Promise<void> {
  const globalRef = globalThis as SeedGlobal;

  if (!globalRef.__ornateSeed) {
    globalRef.__ornateSeed = (async () => {
      try {
        const database = await connectDB();

        await database.collection("admins").createIndex(
          { email: 1 },
          { unique: true }
        );

        await database.collection("services").createIndex(
          { slug: 1 },
          { unique: true }
        );

        await database.collection("projects").createIndex(
          { slug: 1 },
          { unique: true }
        );

        await database.collection("websiteSettings").createIndex(
          { id: 1 },
          { unique: true }
        );

        // await database.collection("counters").createIndex(
        //   { _id: 1 },
        //   { unique: true }
        // );

        await seedAdmin();
        await seedSettings();
        await seedCollections();
      } catch (error) {
        globalRef.__ornateSeed = undefined;

        console.error(
          "[seed] failed:",
          error instanceof Error ? error.message : error
        );
      }
    })();
  }

  await globalRef.__ornateSeed;



async function nextId(collectionName: string): Promise<number> {
  const counters = await getCollection("counters");

  const result = await counters.findOneAndUpdate(
    { _id: collectionName },
    { $inc: { sequence: 1 } },
    { upsert: true, returnDocument: "after" }
  );

  if (!result) {
    throw new Error(`Could not generate ID for ${collectionName}`);
  }

  return result.sequence as number;
}

async function seedAdmin() {
  const admins = await getCollection("admins");

  const email = (
    process.env.ADMIN_EMAIL ?? "admin@ornatedesigns.pk"
  ).toLowerCase();

  // Don't create duplicate admin accounts
  const existingAdmin = await admins.findOne({ email });

  if (existingAdmin) {
    return;
  }

  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    throw new Error("ADMIN_PASSWORD is missing from .env.local");
  }

  const name = process.env.ADMIN_NAME ?? "Ornate Studio Admin";
  const passwordHash = await bcrypt.hash(password, 10);
  const now = new Date();

  await admins.insertOne({
    id: await nextId("admins"),
    name,
    email,
    passwordHash,
    role: "admin",
    createdAt: now,
    updatedAt: now,
  });

  console.log("[seed] Admin account created:", email);
}

}







// async function seedAdmin() {
//   const email = (process.env.ADMIN_EMAIL ?? "admin@ornatedesigns.pk").toLowerCase();
//   const password = process.env.ADMIN_PASSWORD ?? "OrnateAdmin2026!";
//   const name = process.env.ADMIN_NAME ?? "Ornate Studio Admin";
//   const passwordHash = await bcrypt.hash(password, 10);
//   await db
//     .insert(admins)
//     .values({ name, email, passwordHash, role: "admin" })
//     .onConflictDoNothing({ target: admins.email });
// }

// async function seedSettings() {
//   await db
//     .insert(websiteSettings)
//     .values({
//       id: 1,
//       studioName: "Ornate Designs",
//       tagline: "Interior Architecture, Design & Visualisation",
//       heroEyebrow: "Ornate Designs · Interior Architecture · Visualisation",
//       heroHeadline: "Spaces composed with quiet confidence.",
//       heroSubline:
//         "A design studio for interiors, architecture and visualisation — shaping calm, carefully detailed spaces for living and working.",
//       heroImage: px(34378030, 2000),
//       introTitle: "Design that begins with listening.",
//       introBody:
//         "Ornate Designs is a multidisciplinary studio working across interiors, architecture, landscapes and 3D visualisation. We design slowly at the start and decisively at the end: understanding how a space will be used, then resolving every material, joint and shadow around that understanding. Each project is led personally, drawn carefully and detailed to be built.",
//       aboutStory:
//         "Ornate Designs works with private clients, families and small businesses to design spaces that feel considered rather than decorated. Our practice brings interior design, exterior composition, architecture and visualisation into one conversation — so the plan, the materials and the light are decided together instead of being patched together later.\n\nWe work in a calm, structured way: clear briefs, honest budgets and drawings that can actually be built. Where a project needs specialists, we coordinate them. Where a detail needs to be made by hand, we design it.",
//       vision:
//         "To make thoughtful, enduring design accessible to clients who care about how a space feels, not only how it photographs.",
//       mission:
//         "To design and deliver spaces through close collaboration, rigorous drawing and honest communication — from the first conversation to the final installation.",
//       philosophy,
//       approach:
//         "Every engagement starts with a written brief and a measured survey. We present ideas in two or three clear directions rather than one fixed answer, agree the direction together, then develop it through drawings, samples and renders. Nothing is ordered, built or installed without the client seeing it first.",
//       email: "studio@ornatedesigns.pk",
//       phone: "+92 300 000 0000",
//       whatsapp: "+92 300 000 0000",
//       address: "Studio visits by appointment · Pakistan",
//       studioHours: "Monday – Saturday · 10:00 – 19:00 (PKT)",
//       seoTitle: "Ornate Designs — Interior Architecture & Design Studio",
//       seoDescription:
//         "Ornate Designs is a design studio working across interior design, architecture, exterior design, landscape design and 3D architectural visualisation.",
//       ogImage: px(34378030, 1200),
//       announcement: "",
//       stats: [],
//       team: [],
//     })
//     .onConflictDoNothing({ target: websiteSettings.id });
// }

// async function seedCollections() {
//   const [serviceRow] = await db.select({ count: sql<number>`count(*)::int` }).from(services);
//   if (!serviceRow || serviceRow.count === 0) {
//     await db.insert(services).values(serviceSeed).onConflictDoNothing();
//   }
//   const [projectRow] = await db.select({ count: sql<number>`count(*)::int` }).from(projects);
//   if (!projectRow || projectRow.count === 0) {
//     await db.insert(projects).values(projectSeed).onConflictDoNothing();
//   }
// }

// type SeedGlobal = typeof globalThis & { __ornateSeed?: Promise<void> };

// export async function ensureSeeded(): Promise<void> {
//   const globalRef = globalThis as SeedGlobal;
//   if (!globalRef.__ornateSeed) {
//     globalRef.__ornateSeed = (async () => {
//       try {
//         await seedAdmin();
//         await seedSettings();
//         await seedCollections();
//       } catch (error) {
//         globalRef.__ornateSeed = undefined;
//         console.error("[seed] failed:", error instanceof Error ? error.message : error);
//       }
//     })();
//   }
//   await globalRef.__ornateSeed;
// }
