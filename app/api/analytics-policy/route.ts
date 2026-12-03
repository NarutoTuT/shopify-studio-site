// Production and Preview both receive platform-generated Vercel geography.
// Outside the platform, an incoming header does not establish visitor location.
export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country")?.trim().toUpperCase()
  const gpc = request.headers.get("sec-gpc") === "1"
  const policy = process.env.ANALYTICS_STRICT_MODE === "1" || gpc
    ? "denied"
    : process.env.VERCEL !== "1" || !country || !/^[A-Z]{2}$/.test(country) || country === "XX"
      ? "unknown"
      : country === "US" ? "granted" : "denied"

  return Response.json({ policy }, {
    // A 403 with the strict policy distinguishes a browser opt-out from a
    // region that may still accept an explicit opt-in.
    status: gpc ? 403 : 200,
    headers: { "Cache-Control": "private, no-store", "Vercel-CDN-Cache-Control": "no-store" },
  })
}
