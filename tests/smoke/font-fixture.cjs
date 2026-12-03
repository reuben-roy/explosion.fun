module.exports = new Proxy(
  {},
  {
    get(_target, address) {
      const url = new URL(address);
      const family = url.searchParams.get("family")?.split(":")[0];
      if (url.origin !== "https://fonts.googleapis.com" || !family)
        return undefined;
      return `@font-face { font-family: "${family}"; src: local("Arial"); }`;
    },
  },
);
