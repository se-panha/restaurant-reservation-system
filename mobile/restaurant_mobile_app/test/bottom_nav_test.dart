import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/controller/splash_controller.dart';
import 'package:restaurant_mobile_app/view/app/app_screen.dart';
import 'package:restaurant_mobile_app/view/screen/booking/booking_screen.dart';
import 'package:restaurant_mobile_app/view/screen/home/home_screen.dart';

void main() {
  setUp(() {
    Get.reset();
    Get.put(SplashController());
  });

  testWidgets('bottom nav switches tabs and shows the orders badge', (tester) async {
    await tester.pumpWidget(const GetMaterialApp(home: AppScreen()));

    for (final label in ['Home', 'Menu', 'Search', 'Booking', 'Orders']) {
      expect(find.text(label), findsWidgets);
    }
    expect(find.text('1'), findsOneWidget); // orders badge

    final home = find.byType(HomeScreen);
    final booking = find.byType(BookingScreen);
    expect(tester.widget<Offstage>(find.ancestor(of: home, matching: find.byType(Offstage)).first).offstage, isFalse);

    await tester.tap(find.text('Booking').last);
    await tester.pumpAndSettle();

    expect(Get.find<SplashController>().selectedIndex, 3);
    expect(tester.widget<Offstage>(find.ancestor(of: booking, matching: find.byType(Offstage)).first).offstage, isFalse);
  });
}
