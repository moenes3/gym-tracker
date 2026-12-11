// Metro bundler config.
// The web build of expo-sqlite runs SQLite as WebAssembly, which needs two things:
//  1. .wasm files treated as assets
//  2. cross-origin isolation headers so the browser allows SharedArrayBuffer
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push('wasm');

config.server.enhanceMiddleware = (middleware) => (req, res, next) => {
  res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  middleware(req, res, next);
};

module.exports = config;
