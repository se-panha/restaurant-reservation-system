import 'package:flutter/material.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';

class CustomLoadingScreen extends StatelessWidget {
  final bool isLoading;
  const CustomLoadingScreen({super.key, this.isLoading = true});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: isLoading
            ? CircularProgressIndicator(color: ColorResources.primaryColor)
            : const Icon(Icons.check_circle, color: Colors.green, size: 50),
      ),
      backgroundColor: ColorResources.whiteBackgroundColor,
    );
  }
}
