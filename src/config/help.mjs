// Which help pages are published, and the same pages as one text file.
export function published(entries) {
  return entries
    .filter((e) => !e.data.draft)
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function helpText(entries) {
  const pages = published(entries).map(
    (e) =>
      `<page url="/docs/${e.id}" title="${e.data.title.replaceAll('"', "&quot;")}">\n` +
      e.body.trim() +
      "\n</page>\n",
  );
  return ["# EstimateSync Help Center\n", ...pages].join("\n");
}
