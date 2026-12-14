// 301 www.babettes-table.com to the apex, keeping path and query.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.babettes-table.com") {
    return Response.redirect("https://babettes-table.com" + url.pathname + url.search, 301);
  }
  return context.next();
}
