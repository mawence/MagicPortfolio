import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return [
      {
        source: "/maxence",
        destination: "https://mawence.github.io/livre/",
        permanent: false,
      },
    ];
  },
};

export default withMDX(nextConfig);