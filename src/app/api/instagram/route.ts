/**
 * Instagram feed integration point.
 *
 * The public site never invents feed data. When INSTAGRAM_ACCESS_TOKEN and
 * INSTAGRAM_BUSINESS_ACCOUNT_ID are configured this route proxies the Graph API
 * and returns live media. Without them it responds with `configured: false` so
 * the front end can fall back to curated studio imagery and the official link.
 */
export const dynamic = "force-dynamic";
export const revalidate = 0;

type InstagramMedia = {
  id: string;
  caption?: string;
  media_url?: string;
  permalink?: string;
  media_type?: string;
  timestamp?: string;
};

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const accountId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;
  const profileUrl = "https://www.instagram.com/ornatedesigns.pk/";

  if (!token || !accountId) {
    return Response.json({
      success: true,
      data: {
        configured: false,
        profileUrl,
        posts: [] as InstagramMedia[],
        note: "Set INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_BUSINESS_ACCOUNT_ID to enable the live feed.",
      },
    });
  }

  try {
    const url = new URL(`https://graph.instagram.com/${accountId}/media`);
    url.searchParams.set("fields", "id,caption,media_url,permalink,media_type,timestamp");
    url.searchParams.set("limit", "6");
    url.searchParams.set("access_token", token);

    const response = await fetch(url, { next: { revalidate: 900 } });
    if (!response.ok) throw new Error(`Instagram responded with ${response.status}`);
    const payload = (await response.json()) as { data?: InstagramMedia[] };

    return Response.json({
      success: true,
      data: { configured: true, profileUrl, posts: payload.data ?? [] },
    });
  } catch (error) {
    console.error("[instagram]", error instanceof Error ? error.message : error);
    return Response.json({
      success: true,
      data: {
        configured: true,
        profileUrl,
        posts: [] as InstagramMedia[],
        note: "The Instagram feed could not be loaded. Showing studio imagery instead.",
      },
    });
  }
}
