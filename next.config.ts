import type { NextConfig } from "next";
import nextMDX from "@next/mdx";




const nextConfig: NextConfig = {
  /* config options here */

  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],


};


const withMDX = nextMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
export default withMDX(nextConfig);
