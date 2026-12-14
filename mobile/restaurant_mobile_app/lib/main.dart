import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/controller/localization_controller.dart';
import 'package:restaurant_mobile_app/controller/theme_controller.dart';
import 'package:restaurant_mobile_app/environment/env.dart';
import 'package:restaurant_mobile_app/theme/dark_theme.dart';
import 'package:restaurant_mobile_app/theme/light_theme.dart';
import 'package:restaurant_mobile_app/util/app_constants.dart';
import 'package:restaurant_mobile_app/util/messages.dart';
import 'package:restaurant_mobile_app/view/screen/splash/splash_screen.dart';
import 'helper/get_di.dart' as di;

Future<void> main() => bootstrap(Environment.prod);

Future<void> bootstrap(Environment env) async {
  WidgetsFlutterBinding.ensureInitialized();
  AppEnvironment.setUpEnvironment(env);
  await SystemChrome.setPreferredOrientations([DeviceOrientation.portraitUp]);
  final Map<String, Map<String, String>> languages = await di.init();
  SystemChrome.setSystemUIOverlayStyle(const SystemUiOverlayStyle(
    statusBarColor: Colors.transparent,
    statusBarIconBrightness: Brightness.dark,
  ));
  runApp(MyApp(languages: languages));
}

class MyApp extends StatelessWidget {
  final Map<String, Map<String, String>> languages;
  const MyApp({super.key, required this.languages});

  @override
  Widget build(BuildContext context) {
    return GetBuilder<ThemeController>(
      builder: (themeController) {
        return GetBuilder<LocalizationController>(
          builder: (localizeController) {
            return GetMaterialApp(
              title: AppConstants.appName,
              debugShowCheckedModeBanner: false,
              theme: themeController.darkTheme ? dark : light,
              translations: Messages(languages: languages),
              locale: localizeController.locale,
              localizationsDelegates: const [
                GlobalMaterialLocalizations.delegate,
                GlobalWidgetsLocalizations.delegate,
                GlobalCupertinoLocalizations.delegate,
              ],
              supportedLocales: AppConstants.languages
                  .map((l) => Locale(l.languageCode!, l.countryCode))
                  .toList(),
              fallbackLocale: Locale(AppConstants.languages[0].languageCode!, AppConstants.languages[0].countryCode),
              home: const SplashScreen(),
            );
          },
        );
      },
    );
  }
}
