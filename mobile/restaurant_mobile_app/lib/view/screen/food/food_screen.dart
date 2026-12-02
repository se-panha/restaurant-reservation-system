import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/controller/food_controller.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:restaurant_mobile_app/util/next_screen.dart';
import 'package:restaurant_mobile_app/util/style.dart';
import 'package:restaurant_mobile_app/view/custom/custom_app_bar_widget.dart';
import 'package:restaurant_mobile_app/view/custom/custom_button_widget.dart';
import 'package:restaurant_mobile_app/view/custom/custom_show_snakbar.dart';
import 'package:restaurant_mobile_app/view/screen/food/food_detail_screen.dart';

/// Screen: only builds UI. It asks the controller for data and listens with GetBuilder.
class FoodScreen extends StatefulWidget {
  const FoodScreen({super.key});

  @override
  State<FoodScreen> createState() => _FoodScreenState();
}

class _FoodScreenState extends State<FoodScreen> {
  final FoodController foodController = Get.find<FoodController>();

  @override
  void initState() {
    super.initState();
    foodController.getFoods().then((_) {
      if (foodController.errorMessage != null && mounted) {
        customShowSnackBar(foodController.errorMessage!, context);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          CustomAppbarWidget.buildAppBar(context, title: 'Menu'.tr),
          SliverToBoxAdapter(
            child: GetBuilder<FoodController>(
              builder: (controller) {
                if (controller.isLoading) {
                  return const Padding(
                    padding: EdgeInsets.all(32),
                    child: Center(child: CircularProgressIndicator()),
                  );
                }
                if (controller.errorMessage != null) {
                  return Padding(
                    padding: const EdgeInsets.all(16),
                    child: CustomButtonWidget.buildButtonClick(
                      title: 'Retry'.tr,
                      size: 48,
                      onPress: controller.getFoods,
                    ),
                  );
                }
                return Column(
                  children: controller.foods.map((food) {
                    return ListTile(
                      title: Text(food.name ?? '', style: textStyleMedium),
                      subtitle: Text(food.category ?? '', style: textStyleRegular),
                      trailing: Text('\$${food.price?.toStringAsFixed(2) ?? '-'}',
                          style: textStyleBold.copyWith(color: ColorResources.primaryColor)),
                      onTap: () => nextScreen(context, FoodDetailScreen(foodId: food.id!)),
                    );
                  }).toList(),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
