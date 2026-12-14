const nextConfig = {
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/collections.html", destination: "/collections" },
      { source: "/about.html", destination: "/about" },
      { source: "/contact.html", destination: "/contact" },
    ];
  },
};

export default nextConfig;