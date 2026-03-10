const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Metro 0.83 (Expo SDK 54) enables package.json "exports" field resolution by
// default. This causes it to load the ESM builds of packages like zustand 4.x
// and date-fns 3.x, which contain `import.meta` — not supported by Hermes.
// Disabling it makes Metro fall back to each package's "main" field (CJS build).
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
