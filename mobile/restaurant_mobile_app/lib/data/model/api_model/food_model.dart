/// Dart model for one food item returned by the API.
///
/// Example JSON:
/// { "id": 1, "name": "Fried Rice", "price": 2.5, "image": "https://...", "category": "Rice" }
class FoodModel {
  final int? id;
  final String? name;
  final double? price;
  final String? image;
  final String? category;

  FoodModel({this.id, this.name, this.price, this.image, this.category});

  /// JSON (Map) -> Dart object
  factory FoodModel.fromJson(Map<String, dynamic> json) => FoodModel(
        id: json['id'],
        name: json['name'],
        price: (json['price'] as num?)?.toDouble(),
        image: json['image'],
        category: json['category'],
      );

  /// Dart object -> JSON (Map), used when sending data to the API
  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'price': price,
        'image': image,
        'category': category,
      };
}
