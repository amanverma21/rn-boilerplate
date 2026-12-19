module.exports = function (api) {
  api.cache(true);

  const plugins = [];
  // Strip console.* (except errors) from release bundles.
  if (process.env.APP_ENV === 'production') {
    plugins.push(['transform-remove-console', { exclude: ['error', 'warn'] }]);
  }

  // babel-preset-expo (SDK 54) adds the react-native-worklets plugin automatically.
  return {
    presets: ['babel-preset-expo'],
    plugins,
  };
};
