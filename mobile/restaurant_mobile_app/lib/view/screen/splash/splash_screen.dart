import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/app_constants.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:restaurant_mobile_app/util/next_screen.dart';
import 'package:restaurant_mobile_app/util/style.dart';
import 'package:restaurant_mobile_app/view/app/app_screen.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    Future.delayed(const Duration(milliseconds: 1500), () {
      if (mounted) nextScreenReplace(context, const AppScreen());
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: Center(
        child: Text(
          AppConstants.appName.tr,
          style: textStyleBig.copyWith(color: ColorResources.brandOrange, fontSize: 32),
        ),
      ),
    );
  }
}
