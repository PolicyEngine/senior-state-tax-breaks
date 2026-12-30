import type { NextConfig } from "next";

// This is a finished report, so the build writes plain files: nothing runs on a server.
const nextConfig: NextConfig = { output: "export" };

export default nextConfig;
