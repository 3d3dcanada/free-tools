import { LocaleProvider, useT, useLocale, useLocalLink } from "../shared/locale";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DataPromise } from "../shared/kit";
import { catalogFor } from "./catalog";
import { categories, categoryFor, matchesSearch, plainName } from "./navigation";
import ToolGuide from "../seo/ToolGuide";
import type { ToolGuide as Guide } from "../seo/guide";
import { hubSchema } from "../seo/hub-schema";
import { AppIcon, AppTile, CATEGORY_ACCENT, SearchGlyph } from "../shared/toolIcons";
import { TOOL_FAMILIES } from "../seo/tool-families";
import { readRecent } from "./recent";
import { MakerShelf, SITE_BASE } from "../../lib/free-tools-host";
/** Real screens of the tools, for the moving row at the top of the hub. */
const SHOTS: [string, string, string][] = [
  ["qr-code", "QR Studio", "#04D9C4"],
  ["business-card", "Business Cards", "#FF2D92"],
  ["compress-image", "Image Compressor", "#18E36B"],
  ["invoice-generator", "Invoices", "#FF6A00"],
  ["flyer-maker", "Flyers", "#FF2D92"],
  ["merge-pdf", "Merge PDF", "#04D9C4"],
  ["print-cost-calculator", "Print Cost", "#FF6A00"],
  ["poster-maker", "Posters", "#18E36B"],
];
/** One line under each category title. */
const BLURB: Record<string, string> = {
  "QR and Contacts": "Links, Wi-Fi, contacts and events as codes that scan.",
  Design: "Cards, flyers, posters, social images and presentations.",
  Images: "Convert, resize, crop, compress and clean up pictures.",
  "PDF Documents": "Merge, split, reorder, stamp and convert pages.",
  Business: "Invoices, quotes and receipts with your own prices.",
  "3D Printing": "Open a model, check the fit and price the print.",
};
/**
 * The long practical guide stays in the page (it is the hub's text for search and for answer
 * engines) but folds shut on a phone, where it was five screens by itself. Open from 651 px up.
 */
function GuideFold({ guide, label, children }: { guide: Guide; label: string; children?: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (window.matchMedia("(min-width: 651px)").matches && ref.current) ref.current.open = true;
  }, []);
  return (
    <details ref={ref} className="hub-guide">
      <summary>{label}</summary>
      {children}
      <ToolGuide guide={guide} />
    </details>
  );
}
/** The free resources that lived on the old /tools page, kept. */
const MORE: { title: string; accent: string; links: [string, string, string][] }[] = [
  {
    title: "Privacy and Credit",
    accent: "#04D9C4",
    links: [
      ["SNITCH", "/snitch", "The complete image, document and text privacy tool."],
      ["Check image metadata", "/check-image-metadata", "See location, camera, date and other metadata carried by an image."],
      ["Remove EXIF online", "/remove-exif-online", "Remove image metadata in the browser."],
      ["Inspect PDF metadata", "/does-a-pdf-show-who-made-it", "Read supported author and document fields. PDF rewriting is not available here; use a PDF editor and recheck the result."],
      ["Remove a Word document author", "/remove-author-from-word-document", "Inspect Office properties and download a copy with selected fields removed."],
      ["Add photo credit and copyright fields", "/add-copyright-to-photo", "Write credit metadata to JPEG, PNG or WebP. Metadata is attribution, not copyright protection."],
      ["Inspect Content Credentials", "/is-this-image-ai-generated", "Look for C2PA credentials and their validation results."],
    ],
  },
  {
    title: "Learn and Explore",
    accent: "#18E36B",
    links: [
      ["Learn with OpenKernel EDU", "https://openkernel.3d3d.ca", "Play with real operating-system, CPU and memory concepts in a browser."],
      ["Find a 3D model", "/repositories", "A curated map of model libraries, with licence and safety notes."],
      ["Browse our public source code", "/open-source", "CAD, privacy, education, local AI and security tools with direct source links."],
      ["The 3D Printing Academy", "/learn/academy", "Forty free lessons, from first layer to a product worth selling."],
    ],
  },
  // 2026-11-11: run 1 dropped the "Built to order" block and with it the hub's only link to /built,
  // which the site's navigation contract needs. Back as two plain rows, not a block.
  {
    title: "Built to order",
    accent: "#FF2D92",
    links: [
      ["Everything we build, on one page", "/built", "The apps, websites and tools 3D3D has built."],
      ["Commission a tool", "/quote?for=software&context=document-tool", "Describe the repetitive or private job and 3D3D will quote a tool that does exactly that."],
    ],
  },
];

export default function ToolsHub({ guide }: { guide: Guide }) {
  return (
    <LocaleProvider locale={guide.locale}>
      <Hub guide={guide} />
    </LocaleProvider>
  );
}
/**
 * The hub is a launcher (2026-11-11, after the owner: "Nobody knows what's going on. Everything's
 * repetitive."). One heading and one line, the search, the tools used last in this browser,
 * then every tool exactly once in its family, then the other free resources. The guide and
 * the data promise fold shut at the end, still in the server HTML.
 */
function Hub({ guide }: { guide: Guide }) {
  const tr = useT();
  const locale = useLocale();
  const localLink = useLocalLink();
  const toolCatalog = catalogFor(locale);
  const [query, setQuery] = useState("");
  // Read after hydration only: the server has no history, and the first paint must match it.
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => setRecent(readRecent()), []);
  const results = toolCatalog.filter((t) => matchesSearch(`${t.name} ${t.slug} ${t.summary}`, query));
  const recentTools = recent.map((slug) => toolCatalog.find((t) => t.slug === slug)).filter((t) => !!t);
  return (
    <section className="hub-app" aria-label={tr("Free browser tools")}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema(guide)).replace(/</g, "\\u003c") }}
      />
      <div className="hub-top hub-ink">
      <header className="hub-head">
        <h1>{guide.headline}</h1>
        <p>{tr("Pick a tool. It opens ready to use. Your files stay on your device.")}</p>
      </header>
      <div className="hub-find">
        <span aria-hidden="true">
          <SearchGlyph />
        </span>
        <input
          type="search"
          aria-label={tr("Find a Tool")}
          placeholder={tr("Try Wi-Fi, image, invoice or STL")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {query && (
        <p role="status" className="fine hub-status">
          {results.length} {results.length === 1 ? tr("tool") : tr("tools")}
          {locale === "fr" ? ` pour « ${query} »` : ` matching “${query}”`}.
        </p>
      )}
      {!query && recentTools.length > 0 && (
        <section className="hub-recent" aria-label={tr("Recently Used")}>
          <h2>{tr("Recently Used")}</h2>
          <ul className="hub-launch">
            {recentTools.map((t, i) => (
              <li key={t.slug} style={{ ["--accent" as string]: CATEGORY_ACCENT[categoryFor(t.slug)], ["--i" as string]: i }}>
                <AppTile slug={t.slug} locale={locale} href={localLink(`/tools/${t.slug}`)} name={plainName(t.short)} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {!query && (
        <div className="hub-shots" aria-label={tr("Free browser tools")}>
          <ul>
            {[...SHOTS, ...SHOTS].map(([slug, name, hex], k) => (
              <li key={k} aria-hidden={k >= SHOTS.length || undefined} style={{ ["--accent" as string]: hex }}>
                <a href={localLink(`/tools/${slug}`)} tabIndex={k >= SHOTS.length ? -1 : undefined}>
                  <img src={`${SITE_BASE}/media/tools/${slug}-400.webp`} alt={k >= SHOTS.length ? "" : tr(name)} width={400} height={300} loading="lazy" decoding="async" />
                  <span>{tr(name)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
      {/* Each family is a titled group of app tiles. The grounds alternate between a hexagon
          wash and a plain tint of the family colour, so no two neighbours are bare paper. */}
      <div className="hub-groups">
        {categories.slice(1).map((c) => {
          const group = results.filter((t) => categoryFor(t.slug) === c);
          return group.length ? (
            <section
              key={c}
              id={TOOL_FAMILIES.find((f) => f.category === c)?.id}
              className="hub-group hub-family"
              data-wide={group.length > 6 || undefined}
              aria-label={tr(c)}
              style={{ ["--accent" as string]: CATEGORY_ACCENT[c] }}
            >
              <h2>
                <AppIcon category={c} />
                {tr(c)}
              </h2>
              <p>{tr(BLURB[c] ?? "")}</p>
              <ul className="hub-launch">
                {group.map((t, i) => (
                  <li key={t.slug} style={{ ["--i" as string]: i }}>
                    <AppTile slug={t.slug} locale={locale} href={localLink(`/tools/${t.slug}`)} name={plainName(t.short)} summary={t.summary} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null;
        })}
      </div>
      {!results.length && (
        <p className="hub-none">
          {tr("No matching tools. Try a shorter term or select all categories.")}{" "}
          <button type="button" onClick={() => setQuery("")}>{tr("Clear Search")}</button>
        </p>
      )}
      {!query && <MakerShelf lang={locale === "fr" ? "fr" : "en"} without="tools" />}
      {!query &&
        MORE.map((group) => (
          <section key={group.title} className="hub-group hub-more" aria-label={tr(group.title)} style={{ ["--accent" as string]: group.accent }}>
            <h2>
              <AppIcon category={group.title} />
              {tr(group.title)}
            </h2>
            <ul className="hub-list">
              {group.links.map(([label, href, line]) => (
                <li key={href}>
                  <a className="hub-row hub-row-link" href={href.startsWith("http") ? href : localLink(href)}>
                    <span>
                      <strong>{tr(label)}</strong>
                      <small>{tr(line)}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      <GuideFold guide={guide} label={tr("Read the practical guide")}>
        <p className="answer">{guide.answer}</p>
        <DataPromise />
      </GuideFold>
    </section>
  );
}
