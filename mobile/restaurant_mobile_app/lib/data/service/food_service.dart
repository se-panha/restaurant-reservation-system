import 'package:restaurant_mobile_app/data/model/api_model/food_model.dart';
import 'package:restaurant_mobile_app/data/model/response/base/api_response.dart';
import 'package:restaurant_mobile_app/data/repository/food_repository.dart';

/// Service: calls the repository, checks the status code and converts
/// JSON into Dart models. Throws a readable message on failure.
class FoodService {
  final FoodRepository foodRepository;
  FoodService({required this.foodRepository});

  Future<List<FoodModel>> getFoods() async {
    final response = await foodRepository.getFoods();
    if (response.statusCode == 200) {
      // { "data": [ {...}, {...} ], "pages": {...} }
      final result = ResponseList<FoodModel>.fromJson(
        response.body,
        (item) => FoodModel.fromJson(item),
      );
      return result.list ?? [];
    }
    throw response.statusText ?? 'Something went wrong';
  }

  Future<FoodModel> getFoodDetail(int id) async {
    final response = await foodRepository.getFoodDetail(id);
    if (response.statusCode == 200) {
      return FoodModel.fromJson(response.body['data']);
    }
    throw response.statusText ?? 'Something went wrong';
  }
}
