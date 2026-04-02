/** @type {import('next').NextConfig} */
const path = require("path");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const HtmlMinifierWebpackPlugin = require("html-minifier-webpack-plugin");
const redirectUrl = require("./redirect");

const rewrites = () => {
  return [
    {
      source: "/v1/front/api/",
      destination: "http://localhost:5000/v1/front/api/",
    },
  ];
};
const redirects = () => {
  return redirectUrl.map((redirect) => ({
    source: redirect.source,
    destination: redirect.destination,
    permanent: true,
    has: redirect.has || [], 
  }));
};
const nextConfig = {
  swcMinify: true,
  productionBrowserSourceMaps: true,
  optimizeFonts: true,
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "src", "styles")],
  },
  images: {
    domains: ["www.api.247torax.com"],
  },
  compiler: {
    // Enables the styled-components SWC transform
    styledComponents: true,
  },
  env: {
    REACT_APP_API_UPLOADS: process.env.REACT_APP_API_UPLOADS,
    BACKEND_API_URL: "/v1/front/api/",
    RAZORPAY_KEY: process.env.RAZORPAY_KEY,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
    COMPANY_NAME: process.env.COMPANY_NAME,
    REACT_BASE_URL: process.env.REACT_BASE_URL,
  },
  webpack: (config, { webpack }) => {
    config.plugins.push(
      new webpack.ProvidePlugin({
        $: "jquery",
        jQuery: "jquery",
        "window.jQuery": "jquery",
      })
    );
    // Add CSS minimizer plugin
    config.optimization.minimizer.push(new CssMinimizerPlugin());
    config.optimization.minimizer.push(
      new HtmlMinifierWebpackPlugin({
        collapseWhitespace: true,
        removeComments: true,
        // other options
      })
    );
    return config;
  },
  rewrites,
  redirects,
};

module.exports = () => {
  return nextConfig;
};
