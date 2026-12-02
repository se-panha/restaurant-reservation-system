

import 'package:restaurant_mobile_app/util/app_constants.dart';

enum Environment {dev, prod}

abstract class AppEnvironment{

  static late Environment _environment;
  static Environment get environment => _environment;

  static setUpEnvironment(Environment env) {
    _environment = env;
    switch (env) {
      case Environment.dev:
        {
          AppConstants.baseURL = AppConstants.baseURLDev;
          break;
        }
      case Environment.prod:
        {
          AppConstants.baseURL = AppConstants.baseURLPro;
          break;
        }
      default : {
        AppConstants.baseURL = AppConstants.baseURLPro;
      }
    }
  }
}


// flutter run -t lib/main_dev.dart