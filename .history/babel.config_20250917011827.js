module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],

        plugins: [
            'react-native-reanimated/plugin',
            'react-native-worklets/plugin', // вместо 'react-native-reanimated/plugin' и обязательно ПОСЛЕДНИМ

        ],
    };
};
