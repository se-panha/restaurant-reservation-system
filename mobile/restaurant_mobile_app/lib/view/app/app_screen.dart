import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/controller/splash_controller.dart';
import 'package:restaurant_mobile_app/view/custom/custom_bottom_nav_bar.dart';
import 'package:restaurant_mobile_app/view/screen/booking/booking_screen.dart';
import 'package:restaurant_mobile_app/view/screen/home/home_screen.dart';
import 'package:restaurant_mobile_app/view/screen/menu/menu_screen.dart';
import 'package:restaurant_mobile_app/view/screen/orders/orders_screen.dart';
import 'package:restaurant_mobile_app/view/screen/search/search_screen.dart';

/// Main shell of the app: holds the 5 tabs and the bottom navigation bar.
/// The selected tab is stored in [SplashController.selectedIndex], so any
/// screen can switch tabs with `Get.find<SplashController>().changeIndex(i)`.
class AppScreen extends StatelessWidget {
  const AppScreen({super.key});

  static const List<Widget> _pages = [
    HomeScreen(),
    MenuScreen(),
    SearchScreen(),
    BookingScreen(),
    OrdersScreen(),
  ];

  static const List<NavBarItem> _items = [
    NavBarItem(icon: Icons.home_outlined, activeIcon: Icons.home_rounded, label: 'Home'),
    NavBarItem(icon: Icons.restaurant_menu_outlined, activeIcon: Icons.restaurant_menu, label: 'Menu'),
    NavBarItem(icon: Icons.search_rounded, activeIcon: Icons.search_rounded, label: 'Search'),
    NavBarItem(icon: Icons.calendar_month_outlined, activeIcon: Icons.calendar_month, label: 'Booking'),
    NavBarItem(icon: Icons.receipt_long_outlined, activeIcon: Icons.receipt_long, label: 'Orders', badgeCount: 1),
  ];

  @override
  Widget build(BuildContext context) {
    return GetBuilder<SplashController>(
      builder: (controller) {
        return Scaffold(
          backgroundColor: Colors.white,
          // IndexedStack keeps each tab's state (scroll position, inputs) when switching.
          body: IndexedStack(index: controller.selectedIndex, children: _pages),
          bottomNavigationBar: CustomBottomNavBar(
            items: _items,
            currentIndex: controller.selectedIndex,
            onTap: controller.changeIndex,
          ),
        );
      },
    );
  }
}
