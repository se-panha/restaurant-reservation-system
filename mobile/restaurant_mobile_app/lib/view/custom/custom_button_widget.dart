// ignore_for_file: prefer_const_constructors

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:restaurant_mobile_app/util/style.dart';

class CustomButtonWidget {
  //Todo: buildButtonLogin
  static Widget buildButtonLogin({
    required String title,
    required double size,
    bool activeColor = false,
    bool textBold = true,
    void Function()? onPress,
  }) {
    return SizedBox(
      width: double.infinity,
      height: size,
      child: ElevatedButton(
        style: ElevatedButton.styleFrom(
          foregroundColor: ColorResources.transparentColor,
          disabledBackgroundColor: ColorResources.transparentColor,
          disabledForegroundColor: ColorResources.transparentColor,
          surfaceTintColor: ColorResources.transparentColor,
          shadowColor: ColorResources.transparentColor,
          padding: EdgeInsets.zero,
          tapTargetSize: MaterialTapTargetSize.shrinkWrap,
          side: BorderSide(width: 0.0, color: ColorResources.transparentColor),
          backgroundColor: ColorResources.primaryColor,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8.0),
          ),
        ),
        onPressed: onPress,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Image.asset(
              'assets/icons/icon_facebook_50.png',
              width: 24,
              height: 24,
            ),
            SizedBox(width: 8), // Space between icon and text
            Text(
              title,
              style: textStyleLowMedium.copyWith(
                color: activeColor ? ColorResources.whiteColor : ColorResources.whiteColor,
                fontSize: 16 / MediaQuery.of(Get.context!).textScaleFactor,
                fontWeight: textBold ? FontWeight.w500 : FontWeight.normal,
              ),
            ),
          ],
        ),
      ),
    );
  }
  //Todo: buildSocialButton
  static Widget buildSocialButton({
    required String title,
    required double size,
    bool activeColor = false,
    bool textBold = true,
    void Function()? onPress,
  }) {
    return SizedBox(
      width: double.infinity,
      height: size,
      child: ElevatedButton(
        style: ElevatedButton.styleFrom(
          foregroundColor: ColorResources.transparentColor,
          disabledBackgroundColor: ColorResources.transparentColor,
          disabledForegroundColor: ColorResources.transparentColor,
          surfaceTintColor: ColorResources.transparentColor,
          shadowColor: ColorResources.transparentColor,
          padding: EdgeInsets.zero,
          tapTargetSize: MaterialTapTargetSize.shrinkWrap,
          side: BorderSide(width: 0.0, color: ColorResources.transparentColor),
          backgroundColor: ColorResources.primaryColor,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8.0),
          ),
        ),
        onPressed: onPress,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Image.asset(
              'assets/icons/icon_google_50.png',
              width: 24,
              height: 24,
            ),
            SizedBox(width: 8), // Space between icon and text
            Text(
              title,
              style: textStyleLowMedium.copyWith(
                color: activeColor ? ColorResources.whiteColor : ColorResources.whiteColor,
                fontSize: 16 / MediaQuery.of(Get.context!).textScaleFactor,
                fontWeight: textBold ? FontWeight.w500 : FontWeight.normal,
              ),
            ),
          ],
        ),
      ),
    );
  }

  // Todo: buildButtonClick
  static Widget buildButtonClick(
      {required String title,
      required double size,
      bool activeColor = true,
      bool textBold = true,
      void Function()? onPress}) {
    /*if(activeColor == false) {
      return Padding(
        padding: const EdgeInsets.only(bottom: 4.0),
        child: Container(
          alignment: Alignment.center,
          width: Get.width,
          height: 44.0,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.all(Radius.circular(12.0)),
            color: ColorResources.greyColor,
          ),
          child: Text(
            title,
            style: textStyleLowMedium.copyWith(
              color: activeColor ? ColorResources.whiteColor : ColorResources.whiteColor,
              fontSize: 16 / MediaQuery.of(Get.context!).textScaleFactor,
              fontWeight: textBold ? FontWeight.w500 : FontWeight.normal,
            ),
          ),
        ),
      );
    }*/
    return SizedBox(
      width: double.infinity,
      height: size,
      child: ElevatedButton(
        style: ElevatedButton.styleFrom(
          foregroundColor: ColorResources.transparentColor,
          disabledBackgroundColor: ColorResources.transparentColor,
          disabledForegroundColor: ColorResources.transparentColor,
          surfaceTintColor: ColorResources.transparentColor,
          shadowColor: ColorResources.transparentColor,
          padding: EdgeInsets.zero,
          tapTargetSize: MaterialTapTargetSize.shrinkWrap,
          side: BorderSide(width: 0.0, color: ColorResources.transparentColor),
          backgroundColor: activeColor
              ? ColorResources.primaryColor
              : ColorResources.greyColor,
          // backgroundColor: ColorResources.primaryColor,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8.0)),
        ),
        onPressed: onPress,
        child: Text(
          title,
          style: textStyleLowMedium.copyWith(
            color: activeColor ? ColorResources.whiteColor : ColorResources.whiteColor,
            fontSize: 16 / MediaQuery.of(Get.context!).textScaleFactor,
            fontWeight: textBold ? FontWeight.w500 : FontWeight.normal,
          ),
        ),
      ),
    );
  }

  //Todo : buildBoxButtonPay
  static Widget buildBoxButtonPay(
      {required String title,
      required dynamic price,
      bool isSelected = true,
      void Function()? onPress}) {
    return Expanded(
      flex: 2,
      child: GestureDetector(
        onTap: onPress,
        child: Container(
          width: 120,
          height: 120,
          decoration: BoxDecoration(
            color: isSelected
                ? ColorResources.blueColor
                : Colors.white,
            borderRadius: BorderRadius.circular(10),
            border: Border.all(color: Colors.blue),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            mainAxisAlignment: MainAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  CircleAvatar(
                    radius: 10,
                    backgroundColor: isSelected
                        ? Colors.greenAccent
                        : Colors.white,
                    child: isSelected
                        ? Icon(
                            Icons.check,
                            color: Colors.white,
                            size: 20,
                          )
                        : null,
                  ),
                ],
              ),
              SizedBox(height: 16),
              Text(
                title,
                style: textStyleLowMedium.copyWith(
                  fontSize: 14,
                  color: isSelected
                      ? ColorResources.whiteBackgroundColor
                      : Colors.black,
                ),
                maxLines: 2,
                textAlign: TextAlign.center,
              ),
              SizedBox(height: 8),
              Text(
                "\$$price",
                style: textStyleMedium.copyWith(
                  color: isSelected
                      ? ColorResources.whiteBackgroundColor
                      : Colors.black,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
