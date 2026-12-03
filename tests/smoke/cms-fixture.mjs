const request = globalThis.fetch;
const post = {
  slug: "smoke-review",
  title: "Smoke Review",
  content: "<p>Smoke review content</p>",
  excerpt: "<p>Smoke review excerpt</p>",
  date: "2025-01-01T00:00:00",
  categories: { nodes: [{ name: "Anime", slug: "anime" }] },
};

globalThis.fetch = async (input, options) => {
  const url = typeof input === "string" ? input : input.url;
  if (url !== "https://cms.explosion.fun/graphql")
    return request(input, options);
  const { query } = JSON.parse(options.body);
  if (/\bpost\s*\(/.test(query)) return Response.json({ data: { post } });
  return Response.json({
    data: {
      posts: {
        nodes: [post],
        pageInfo: { hasNextPage: false, endCursor: null },
      },
    },
  });
};
