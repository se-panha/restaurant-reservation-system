import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/data/model/api_model/food_model.dart';
import 'package:restaurant_mobile_app/data/service/food_service.dart';
import 'package:restaurant_mobile_app/util/style.dart';

/// Detail screen: receives the id through its constructor (navigation argument).
class FoodDetailScreen extends StatelessWidget {
  final int foodId;
  const FoodDetailScreen({super.key, required this.foodId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Detail'.tr)),
      body: FutureBuilder<FoodModel>(
        future: Get.find<FoodService>().getFoodDetail(foodId),
        builder: (context, snapshot) {
          if (snapshot.connectionState != ConnectionState.done) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) return Center(child: Text(snapshot.error.toString()));
          final food = snapshot.data!;
          return Padding(
            padding: const EdgeInsets.all(16),
            child: Text('${food.name}  •  \$${food.price}', style: textStyleBig),
          );
        },
      ),
    );
  }
}
