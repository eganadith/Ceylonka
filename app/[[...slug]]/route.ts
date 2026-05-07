import { NextRequest, NextResponse } from "next/server";

const TARGET_ORIGIN = "https://elementorkits-1.nextdin.com";
const TARGET_BASE_PATH = "/restora";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const TEXT_REPLACEMENTS: Array<[string, string]> = [
  ["Restora", "CEYLONKA"],
  ["Contact & Location", "Contact & Location"],
  ["info@restora.com", "hello@ceylonkadubai.com"],
  ["London Eye, London, United Kingdom", "Marina Walk, Dubai Marina, Dubai, UAE"],
  ["New York Street No. 123 NY", "Marina Walk, Dubai Marina, Dubai, UAE"],
  ["(555) 123-4567", "058 899 0082"],
  ["+1 234 567 8900", "058 899 0082"],
  ["@restora", "@ceylonkadubai"],
  ["Chef Robert Martinez", "Chef Roshan Perera"],
  ["Truffle Mushroom Risotto", "Sri Lankan Crab Curry"],
  ["Truffle Mushroom Soup", "Unlimited Seafood Platter"],
  ["Restora © 2026. All rights reserved.", "© 2026 Ceylonka Dubai. All rights reserved."],
  [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    "From Dubai Marina sunsets to late-night seafood feasts, every Ceylonka experience is crafted with warmth, precision, and unmistakable Sri Lankan character."
  ],
  [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    "At Ceylonka, each plate is prepared with island spices, fresh ingredients, and the kind of hospitality that turns first visits into weekly rituals."
  ],
  [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
    "Authentic Ceylon flavours, daily fresh prep, and attentive service come together in every dish we serve."
  ],
  [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
    "Handcrafted recipes, bold spice blends, and waterfront ambience define the Ceylonka dining experience."
  ],
  [
    "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    "Ceylonka brings authentic Sri Lankan cuisine to Marina Walk in a setting made for long conversations and unforgettable meals."
  ],
  [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Ceylonka serves authentic Sri Lankan flavours with refined waterfront dining in Dubai Marina."
  ],
  ["Lorem ipsum dolor sit amet", "Ceylonka Dubai"]
];

const COLOR_REPLACEMENTS: Array<[string, string]> = [
  ["#B38F6F", "#BEAC99"],
  ["#84041A", "#654935"],
  ["#654934", "#654935"],
  ["#161616", "#23817D"],
  ["#454545", "#7FB11A"],
  ["#F2F1ED", "#E2CCB4"],
  ["#FD9631", "#E6BE63"],
  ["#BEAC98", "#BEAC99"],
  ["#23827E", "#23817D"],
  ["#E6BF62", "#E6BE63"]
];

const PALETTE_GLOBAL_STYLE = `<style id="ceylonka-palette-overrides">
:root, html, body, .elementor-kit-3{
  --e-global-color-primary:#654935 !important;
  --e-global-color-secondary:#23817D !important;
  --e-global-color-text:#23817D !important;
  --e-global-color-accent:#7FB11A !important;
  --e-global-color-c005659:#BEAC99 !important;
  --e-global-color-7e62167:#654935 !important;
  --e-global-color-256dab3:#23817D !important;
  --e-global-color-94e68e2:#7FB11A !important;
  --e-global-color-3e6bd5a:#E2CCB4 !important;
  --e-global-color-32a621f:#FFFFFF !important;
}

.elementor-button, button, input[type="submit"]{
  background-color:#654935 !important;
  border-color:#654935 !important;
}
.elementor-button:hover, button:hover, input[type="submit"]:hover{
  background-color:#23817D !important;
  border-color:#23817D !important;
}

/* Make Ceylonka logo larger across header/footer instances */
img[src*="Asset%201.png"],
img[src*="Asset 1.png"]{
  width: 100px !important;
  height: auto !important;
  max-width: 100% !important;
  padding: 10px !important;
  box-sizing: border-box !important;
}

/* Header gradient: top existing color, bottom transparent */
#masthead,
header#masthead{
  background: linear-gradient(
    to bottom,
    rgba(35, 129, 125, 1) 0%,
    rgba(35, 129, 125, 0) 100%
  ) !important;
}

/* Floating tropical decoration from top-right at 20% transparency */
body::before{
  content: "";
  position: fixed;
  top: 0;
  right: 0;
  width: clamp(180px, 26vw, 420px);
  height: clamp(180px, 26vw, 420px);
  background: url('/tropical1.png') no-repeat top right / contain;
  opacity: 0.2;
  pointer-events: none;
  z-index: 0;
  animation: ceylonkaFloat 6s ease-in-out infinite;
}

#page{
  position: relative;
  z-index: 1;
}

@keyframes ceylonkaFloat{
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(10px); }
}
</style>`;

const BRAND_HEAD_TAGS = `
<link rel="icon" href="/Asset%201.png" type="image/png" />
<link rel="shortcut icon" href="/Asset%201.png" type="image/png" />
<link rel="apple-touch-icon" href="/Asset%201.png" />
`;

function buildTargetUrl(request: NextRequest, slug: string[] = []) {
  const normalizedPath = slug.length ? `/${slug.join("/")}` : "/";
  const url = new URL(`${TARGET_BASE_PATH}${normalizedPath}`, TARGET_ORIGIN);
  url.search = request.nextUrl.search;
  return url.toString();
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug?: string[] }> }
) {
  const { slug } = await context.params;
  const targetUrl = buildTargetUrl(request, slug ?? []);

  const upstream = await fetch(targetUrl, {
    cache: "no-store",
    headers: {
      "user-agent":
        request.headers.get("user-agent") ?? "Mozilla/5.0 (compatible; Next.js mirror)"
    }
  });

  const contentType = upstream.headers.get("content-type") ?? "text/html; charset=utf-8";

  if (contentType.includes("text/html")) {
    let html = await upstream.text();
    for (const [from, to] of TEXT_REPLACEMENTS) {
      html = html.split(from).join(to);
    }
    html = html.replace(
      /Quisque faucibus ex sapien vitae pellentesque sem placerat\.?\s*In id cursus mi pretium tellus duis convallis\.?/gi,
      ""
    );
    for (const [from, to] of COLOR_REPLACEMENTS) {
      html = html.split(from).join(to).split(from.toLowerCase()).join(to);
    }

    html = html
      .split("https://elementorkits-1.nextdin.com/restora/")
      .join("/")
      .split("https://elementorkits-1.nextdin.com/restora")
      .join("/");

    html = html
      // Replace all old Restora logo variants with local brand logo.
      .replace(
        /https:\/\/elementorkits-1\.nextdin\.com\/restora\/wp-content\/uploads\/sites\/16\/2026\/03\/logo(?:-[^"']*)?\.png/gi,
        "/Asset%201.png"
      )
      .replace(
        /\/wp-content\/uploads\/sites\/16\/2026\/03\/logo(?:-[^"']*)?\.png/gi,
        "/Asset%201.png"
      );

    if (html.includes("</head>")) {
      html = html.replace("</head>", `${BRAND_HEAD_TAGS}${PALETTE_GLOBAL_STYLE}</head>`);
    }

    return new NextResponse(html, {
      status: upstream.status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store, no-cache, must-revalidate, proxy-revalidate"
      }
    });
  }

  const body = await upstream.arrayBuffer();

  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "content-type": contentType,
      "cache-control": "no-store, no-cache, must-revalidate, proxy-revalidate"
    }
  });
}
