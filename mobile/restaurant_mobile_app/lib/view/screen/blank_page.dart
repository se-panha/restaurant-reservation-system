import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';

/// Temporary empty page used by each tab until its real UI is built.
class BlankPage extends StatelessWidget {
  final String title;
  const BlankPage({super.key, required this.title});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Center(
          child: Text(
            title.tr,
            style: TextStyle(fontSize: 18, color: ColorResources.greyColor),
          ),
        ),
      ),
    );
  }
}
