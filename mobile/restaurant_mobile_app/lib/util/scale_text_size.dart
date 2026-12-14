
import 'package:flutter/cupertino.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/helper/responsive_helper.dart';

class FontSizeText extends GetxController {

  final double scaleText;
  FontSizeText(BuildContext context) : scaleText = MediaQuery.of(context).textScaleFactor;

  double get fontSizeExtraExtraSmall => Responsive.isTab() ? 10 * scaleText : (Get.width >= 1300 ? 12 * scaleText : 8 / scaleText);
  double get fontSizeExtraSmall => Responsive.isTab() ? 11 * scaleText : (Get.width >= 1300 ? 14 * scaleText : 10.5 / scaleText);
  double get fontSizeSmall => Responsive.isTab() ? 13 * scaleText : (Get.width >= 1300 ? 16 * scaleText : 12 / scaleText);
  double get fontSizeMedium => 14.5 / scaleText;
  double get fontSizeDefault => 16 / scaleText;
  double get fontSizeLarge => Responsive.isTab() ? 20 / scaleText : (Get.width >= 1300 ? 20 * scaleText : 16 / scaleText);
  double get fontSizeExtraLarge => Responsive.isTab() ? 28 / scaleText : (Get.width >= 1300 ? 22 * scaleText : 18 / scaleText);
  double get fontSizeOverLarge => Responsive.isTab() ? 34 / scaleText : (Get.width >= 1300 ? 28 * scaleText : 22 / scaleText);
  double get fontSizeBigLarge => Responsive.isTab() ? 34 / scaleText : (Get.width >= 1300 ? 28 * scaleText : 24 / scaleText);

  @override
  void update([List<Object>? ids, bool condition = true]) {
    // TODO: implement update
    super.update(ids, condition);
  }
}
