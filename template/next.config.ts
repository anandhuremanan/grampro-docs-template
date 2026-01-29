import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";

const nextConfig: NextConfig = {
  /* config options here */
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    remotePatterns: [],
  },
  experimental: {
    mdxRs: false, // Must be false for rehype plugins to work in some cases, or check compatibility
  },
};

const options = {
  theme: "one-dark-pro",
  keepBackground: true,
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [[rehypePrettyCode, options]],
  },
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);
