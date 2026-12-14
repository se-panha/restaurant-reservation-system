import 'dart:convert';
import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/controller/food_controller.dart';
import 'package:restaurant_mobile_app/controller/localization_controller.dart';
import 'package:restaurant_mobile_app/controller/splash_controller.dart';
import 'package:restaurant_mobile_app/controller/theme_controller.dart';
import 'package:restaurant_mobile_app/data/api/api_client.dart';
import 'package:restaurant_mobile_app/data/model/response/language_model.dart';
import 'package:restaurant_mobile_app/data/repository/food_repository.dart';
import 'package:restaurant_mobile_app/data/repository/language_repository.dart';
import 'package:restaurant_mobile_app/data/service/food_service.dart';
import 'package:restaurant_mobile_app/helper/network_info.dart';
import 'package:restaurant_mobile_app/util/app_constants.dart';
import 'package:shared_preferences/shared_preferences.dart';

Future<Map<String, Map<String, String>>> init() async {
  // Core
  final sharedPreferences = await SharedPreferences.getInstance();
  Get.lazyPut(() => sharedPreferences);
  Get.lazyPut(() => Connectivity());
  Get.lazyPut(() => NetworkInfo(Get.find()));
  Get.lazyPut(() => DioClient(appBaseUrl: AppConstants.baseURL, sharedPreferences: Get.find()));

  // Repository
  Get.lazyPut(() => LanguageRepository());
  Get.lazyPut(() => FoodRepository(dioClient: Get.find()));

  // Service
  Get.lazyPut(() => FoodService(foodRepository: Get.find()));

  // Controller
  Get.lazyPut(() => SplashController());
  Get.lazyPut(() => ThemeController(sharedPreferences: Get.find()));
  Get.lazyPut(() => LocalizationController(sharedPreferences: Get.find(), dioClient: Get.find()));
  Get.lazyPut(() => FoodController(foodService: Get.find()));

  // Load translations
  final Map<String, Map<String, String>> languages = {};
  for (LanguageModel languageModel in AppConstants.languages) {
    final String jsonString = await rootBundle.loadString('assets/languages/${languageModel.languageCode}.json');
    final Map<String, dynamic> mappedJson = json.decode(jsonString);
    languages['${languageModel.languageCode}_${languageModel.countryCode}'] =
        mappedJson.map((key, value) => MapEntry(key, value.toString()));
  }
  return languages;
}
