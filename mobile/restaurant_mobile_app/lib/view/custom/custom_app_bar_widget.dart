// ignore_for_file: prefer_const_constructors

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:restaurant_mobile_app/util/style.dart';


class CustomAppbarWidget {
  // Todo: buildButtonClick
  static SliverAppBar buildAppBar(
      BuildContext context, {required String title}) {
    return SliverAppBar(
      backgroundColor: ColorResources.primaryColor,
      leading: GestureDetector(
        onTap: () =>  Navigator.pop(context),
        child: Container(
          decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(10.0)
          ),
          height: 60,
          width: 60,
          child: Tab(
            height: Get.height,
            icon: Image.asset(
              "assets/icons/logo_arrow_back_ios.png",
              color: ColorResources.whiteColor,
              height: 18,
              width: 18,
            ),
          ),
        ),
      ),
      title: Text(
        title,
        style: textStyleLowMedium.copyWith(color: ColorResources.whiteColor,fontSize: 16/ MediaQuery.of(context).textScaleFactor,),
      ),
      centerTitle: true,
      pinned: true,
    );
  }

  static AppBar buildAppBars(
      BuildContext context, {required String title}) {
    return AppBar(
      backgroundColor: ColorResources.primaryColor,
      leading: GestureDetector(
        onTap: () =>  Navigator.pop(context),
        child: Container(
          decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(10.0)
          ),
          height: 60,
          width: 60,
          child: Tab(
            height: Get.height,
            icon: Image.asset(
              "assets/icons/logo_arrow_back_ios.png",
              color: ColorResources.whiteColor,
              height: 18,
              width: 18,
            ),
          ),
        ),
      ),
      title: Text(
        title,
        style: textStyleLowMedium.copyWith(color: ColorResources.whiteColor,fontSize: 16/ MediaQuery.of(context).textScaleFactor,),
      ),
      centerTitle: true,
    );
  }
}
