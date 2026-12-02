import 'package:get/get.dart';
import 'package:restaurant_mobile_app/data/model/api_model/food_model.dart';
import 'package:restaurant_mobile_app/data/service/food_service.dart';

/// Controller: holds UI state (loading, list, error) and calls the service.
/// Screens rebuild with GetBuilder<FoodController> whenever update() is called.
class FoodController extends GetxController {
  final FoodService foodService;
  FoodController({required this.foodService});

  bool isLoading = false;
  String? errorMessage;
  List<FoodModel> foods = [];

  Future<void> getFoods() async {
    isLoading = true;
    errorMessage = null;
    update();
    try {
      foods = await foodService.getFoods();
    } catch (e) {
      errorMessage = e.toString();
    }
    isLoading = false;
    update();
  }
}
