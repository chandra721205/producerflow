/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native
 */
const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");

const config = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    sourceExts: ["js", "json", "ts", "tsx", "cjs"],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
