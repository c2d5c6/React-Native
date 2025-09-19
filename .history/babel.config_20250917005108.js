module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'], // см. пункт 2
        plugins: [
            // другие плагины (если есть) здесь...
            'react-native-worklets/plugin', // ДОЛЖЕН быть последним
        ],
    };
};