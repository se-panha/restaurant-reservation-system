// ignore_for_file: prefer_const_constructors

import 'package:flutter/material.dart';

class ColorResources {
  // Restaurant brand (bottom navigation / design)
  static const Color brandOrange = Color(0xFFD9622B);
  static const Color brandOrangeDark = Color(0xFFB9481C);
  static const Color brandOrangeLight = Color(0xFFFCE9DA);
  static const Color navInactive = Color(0xFF8C8C8C);
  static const LinearGradient brandGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [Color(0xFFE5703A), Color(0xFFC2501F)],
  );

  static Color successColor = Color(0xff27AE60);
  static Color warningColor = Color(0xffE2B93B);
  static Color errorColor = Color(0xffEB5757);
  static Color violetColor = Color(0xff2D5093);
  static Color blueGreyColor = Color(0xffF6F6F6);
  static Color orangeColor = Color(0xffFFA438);
  static Color yellowColor = Color(0xffffd400);
  static Color whiteBackgroundColor = Color(0xffF8F8F8);
  static Color backgroundBannerColor = Color(0xffbfbfbf).withOpacity(0.15);
  static Color blueColor = Color(0xff2792D1);
  static Color redColor = Color(0xffED0000);
  static Color greyColor = Color(0xFFC7C7C7);
  static Color greyBackgroundColor = Color(0xFFEEEEEE);
  static Color blackColor = Color(0xff000000);
  static Color whiteColor = Color(0xffffffff);
  static const Color transparentColor = Colors.transparent;
  static Color primaryColor = Color(0xff42629E);
  static Color secondaryColor = Colors.white;
  static Color primaryBackground = Color(0xff42629E).withOpacity(0.1);
  static LinearGradient linearGradient = LinearGradient(
      begin: Alignment.topCenter,
      end: Alignment.bottomCenter,
      colors: const [
        Color(0xff172338),
        Color(0xff42629E),
      ]
  );
}
