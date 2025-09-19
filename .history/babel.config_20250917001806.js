module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // ваши плагины...
            'react-native-reanimated/plugin',
        ],
    };
};
