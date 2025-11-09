module.exports = function (api) {
  api.cache(true);
  return {
    // `nativewind/babel` exposes a preset-like config (it injects plugins),
    // so load it as a preset to avoid "`.plugins is not a valid Plugin property" errors
    presets: ["babel-preset-expo", "nativewind/babel"],
    plugins: [],
  };
};
