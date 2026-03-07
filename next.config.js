/** @type {import('next').NextConfig} */
const nextConfig = {
  rewrites: async () => ({
    beforeFiles: [{ source: "/", destination: "/chat" }],
  }),
};

module.exports = nextConfig;
