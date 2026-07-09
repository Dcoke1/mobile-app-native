module.exports = {
  expo: {
    name: "mobile-native-app",

    slug: "mobile-native-app",

    version: "1.0.0",

    orientation: "portrait",

    icon: "./assets/images/icon.png",

    scheme: "mobilenativeapp",

    userInterfaceStyle: "automatic",

    ios: {
      icon: "./assets/expo.icon",

      bundleIdentifier: "com.lightpath.mobilenativeapp",
    },

    android: {
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",

        foregroundImage: "./assets/images/android-icon-foreground.png",

        backgroundImage: "./assets/images/android-icon-background.png",

        monochromeImage: "./assets/images/android-icon-monochrome.png",
      },

      predictiveBackGestureEnabled: false,

      package: "com.lightpath.mobilenativeapp",
    },

    web: {
      output: "static",

      favicon: "./assets/images/favicon.png",
    },

    plugins: [
      "expo-router",

      [
        "expo-splash-screen",

        {
          backgroundColor: "#208AEF",

          android: {
            image: "./assets/images/splash-icon.png",

            imageWidth: 76,
          },
        },
      ],

      [
        "expo-arcgis",

        {
          clientId: process.env.EXPO_PUBLIC_ARCGIS_CLIENT_ID,

          clientSecret: process.env.EXPO_PUBLIC_ARCGIS_CLIENT_SECRET,
        },
      ],
    ],

    experiments: {
      typedRoutes: true,

      reactCompiler: true,
    },
  },
};
