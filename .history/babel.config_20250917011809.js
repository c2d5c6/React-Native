module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        'react-native-worklets/plugin', // вместо 'react-native-reanimated/plugin' и обязательно ПОСЛЕДНИМ

        plugins: ['react-native-reanimated/plugin'],
    };
};
