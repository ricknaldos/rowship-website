import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: `@reference "${path.posix.join(process.cwd().replace(/\\/g, "/"), "src/app/globals.css")}";`,
  },
};

export default nextConfig;
