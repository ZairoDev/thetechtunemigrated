type StaticHtmlProps = {
  html: string;
};

export default function StaticHtml({ html }: StaticHtmlProps) {
  // display:contents keeps original DOM layout (header/hero CSS) intact
  return (
    <div
      className="brk-html-root"
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
