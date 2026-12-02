export async function onRequest({ request }) {
  const url = new URL(request.url);
  const target = "https://test-nuit-info-2.onrender.com" + url.pathname + url.search;
  return fetch(new Request(target, request));
}