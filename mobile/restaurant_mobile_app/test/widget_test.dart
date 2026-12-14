import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/main.dart';
import 'package:restaurant_mobile_app/view/app/app_screen.dart';
import 'package:restaurant_mobile_app/helper/get_di.dart' as di;
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  testWidgets('App boots to splash screen', (WidgetTester tester) async {
    SharedPreferences.setMockInitialValues({});
    final languages = await di.init();
    await tester.pumpWidget(MyApp(languages: languages));
    await tester.pump();
    expect(find.byType(GetMaterialApp), findsOneWidget);

    // Splash waits 1.5s, then replaces itself with the tab shell.
    await tester.pump(const Duration(seconds: 2));
    await tester.pumpAndSettle();
    expect(find.byType(AppScreen), findsOneWidget);
  });
}
