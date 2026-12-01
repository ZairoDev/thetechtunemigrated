import { readFileSync } from "fs";
import path from "path";

export function loadHtml(name: string): string {
  const filePath = path.join(process.cwd(), "content", "html", name);
  return readFileSync(filePath, "utf8");
}

const SLIDER_OPEN = '<div id="rev_slider_19_1_wrapper"';

const REVIEWS_SLOT = "<!--TT_REVIEWS_SLOT-->";

/**
 * Split home.html so the Revolution Slider can be replaced by the React hero.
 * Reviews Brk block is cut so React ReviewsCarousel can mount in the gap.
 */
export function splitHomeHtml(): {
  before: string;
  afterBeforeReviews: string;
  afterAfterReviews: string;
} {
  const html = loadHtml("home.html");
  const wrapperStart = html.indexOf(SLIDER_OPEN);
  if (wrapperStart === -1) {
    return { before: html, afterBeforeReviews: "", afterAfterReviews: "" };
  }

  // Prefer cutting from the sr-only h1 that precedes the slider
  let cutStart = wrapperStart;
  const srOnly = html.lastIndexOf('<h1 class="sr-only"', wrapperStart);
  if (srOnly !== -1 && wrapperStart - srOnly < 240) {
    cutStart = srOnly;
  }

  let depth = 0;
  let i = wrapperStart;
  let wrapperEnd = -1;
  while (i < html.length) {
    const nextOpen = html.indexOf("<div", i);
    const nextClose = html.indexOf("</div>", i);
    if (nextClose === -1) break;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth += 1;
      i = nextOpen + 4;
    } else {
      depth -= 1;
      i = nextClose + 6;
      if (depth === 0) {
        wrapperEnd = i;
        break;
      }
    }
  }

  if (wrapperEnd === -1) {
    return {
      before: html.slice(0, cutStart),
      afterBeforeReviews: "",
      afterAfterReviews: "",
    };
  }

  const before = html.slice(0, cutStart);
  let after = html.slice(wrapperEnd);

  if (!/id=["']contact["']/.test(after)) {
    after = after.replace(
      /<footer(\s+[^>]*?)class="([^"]*\bbrk-footer\b[^"]*)"/,
      '<footer$1id="contact" class="$2"',
    );
    if (!/id=["']contact["']/.test(after)) {
      after = after.replace("<footer", '<footer id="contact"');
    }
  }

  // Strip legacy about block — React AboutSection replaces it
  after = after.replace(
    /<section(?:\s+[^>]*?)?(?:id=["']about["'][^>]*?|style="margin-top:-151px;z-index:999;position:relative")[\s\S]*?<\/section>/i,
    "",
  );

  // Strip legacy tabbed services — React ServiceExplorer replaces it
  after = after.replace(
    /<section(?:\s+[^>]*?)?class="[^"]*\bcustom-tabbed-contents-mt\b[^"]*"[\s\S]*?<\/section>/i,
    "",
  );

  // Strip Brk layered testimonials — React ReviewsCarousel replaces it
  after = after.replace(
    /<section class="pt-70">\s*<div class="text-center mb-30 mb-lg-70">[\s\S]*?Our Reviews[\s\S]*?brk-testimonials-layered-horizontal[\s\S]*?<\/section>/i,
    REVIEWS_SLOT,
  );

  // Drop orphan closing wrappers left after slider cut
  after = after.replace(/^\s*<\/div>\s*/i, "");

  const [afterBeforeReviews = after, afterAfterReviews = ""] = after.split(REVIEWS_SLOT);

  return { before, afterBeforeReviews, afterAfterReviews };
}
