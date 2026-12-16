/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["firebasestorage.googleapis.com"],
  },
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  serverComponentsExternalPackages: ["firebase", "firebase/auth", "firebase/firestore"],
  webpack: (config, { isServer }) => {
    // منع ترجمة كود Firebase من جهة الخادم (SSR) لتجنب تعارض undici مع SWC
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push("firebase", "firebase/auth", "firebase/firestore");
    }
    return config;
  },
};

module.exports = nextConfig;
