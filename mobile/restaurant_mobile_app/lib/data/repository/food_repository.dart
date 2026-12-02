import 'package:get/get.dart';
import 'package:restaurant_mobile_app/data/api/api_client.dart';
import 'package:restaurant_mobile_app/util/app_constants.dart';

/// Repository: the ONLY layer that knows endpoints and talks to DioClient.
/// Returns the raw [Response]; it does not parse or contain business logic.
class FoodRepository {
  final DioClient dioClient;
  FoodRepository({required this.dioClient});

  Future<Response> getFoods() => dioClient.getData(AppConstants.getFoods);

  Future<Response> getFoodDetail(int id) => dioClient.getData('${AppConstants.getFoods}/$id');
}
