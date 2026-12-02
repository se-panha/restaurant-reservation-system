import 'package:flutter/material.dart';
import 'package:restaurant_mobile_app/data/model/response/language_model.dart';
import 'package:restaurant_mobile_app/util/app_constants.dart';

class LanguageRepository {
  List<LanguageModel> getAllLanguages({required BuildContext context}) {
    return AppConstants.languages;
  }
}