// @ts-check

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/mesoGPT",
        destination:
          "https://medium.com/@shanthan1000/mesogpt-building-and-training-large-language-models-from-scratch-a0a514cb7a3f?sharedUserId=shanthan1000",
        permanent: true,
      },
      {
        source: "/centroidrouter",
        destination: "https://centroid-router-266562650243.us-central1.run.app/",
        permanent: true,
      },
    ];
  },
};

export default config;
