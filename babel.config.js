module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // If you use any plugins like react-native-reanimated, add them here
        ],
    };
};
