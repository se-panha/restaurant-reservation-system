// flutter run -t lib/environment/main_prod.dart
import 'package:restaurant_mobile_app/environment/env.dart';
import 'package:restaurant_mobile_app/main.dart';

Future<void> main() => bootstrap(Environment.prod);
