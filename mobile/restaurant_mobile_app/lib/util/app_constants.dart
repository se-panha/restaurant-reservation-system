import 'package:restaurant_mobile_app/data/model/response/language_model.dart';

String? fcmTokenPublic;
String? userIdPublic;

class AppConstants {
  static String appName = "Restaurant";

  // Base URLs (set via AppEnvironment.setUpEnvironment)
  static const String baseURLPro = "https://api.example.com";
  static const String baseURLDev = "https://dev-api.example.com";
  static String baseURL = baseURLPro;

  // Auth endpoints
  static const String login = "/api/v1/login";
  static const String register = "/api/v1/register";
  static const String signOut = "/api/v1/logout";
  static const String userProfile = "/api/v1/user/profile";

  // Food endpoints
  static const String getFoods = "/api/foods";

  // Local storage keys
  static const String token = "token";
  static const String theme = "app_theme";
  static const String languageCode = "language_code";
  static const String countryCode = "country_code";
  static const String isSelectNumber = "isSelectNumber";

  static const String logo = "assets/images/logo.jpg";

  // Translations
  static List<LanguageModel> languages = [
    LanguageModel(
        imageUrl: "assets/images/logo_english.png",
        languageName: "English",
        countryCode: "US",
        languageCode: "en"),
    LanguageModel(
        imageUrl: "assets/images/logo_khmer.png",
        languageName: "Khmer",
        countryCode: "KH",
        languageCode: "km"),
    LanguageModel(
        imageUrl: "assets/images/logo_china.jpg",
        languageName: "简体中文",
        countryCode: "CN",
        languageCode: "zh"),
  ];
}
