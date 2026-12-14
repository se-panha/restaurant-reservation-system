import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';

/// One tab in [CustomBottomNavBar].
class NavBarItem {
  final IconData icon;
  final IconData activeIcon;
  final String label;
  final int badgeCount;

  const NavBarItem({
    required this.icon,
    required this.activeIcon,
    required this.label,
    this.badgeCount = 0,
  });
}

/// Bottom navigation bar with a raised circular button in the center.
///
/// Usage:
/// ```dart
/// CustomBottomNavBar(
///   items: [...],          // odd count; the middle item is the circle button
///   currentIndex: index,
///   onTap: (i) => controller.changeIndex(i),
/// )
/// ```
class CustomBottomNavBar extends StatelessWidget {
  final List<NavBarItem> items;
  final int currentIndex;
  final ValueChanged<int> onTap;

  const CustomBottomNavBar({
    super.key,
    required this.items,
    required this.currentIndex,
    required this.onTap,
  });

  int get _centerIndex => items.length ~/ 2;

  @override
  Widget build(BuildContext context) {
    final double bottomInset = MediaQuery.of(context).padding.bottom;
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.06),
            blurRadius: 16,
            offset: const Offset(0, -4),
          ),
        ],
      ),
      padding: EdgeInsets.only(bottom: bottomInset > 0 ? bottomInset - 8 : 8, top: 6),
      child: SizedBox(
        height: 74,
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: List.generate(items.length, (index) {
            return Expanded(
              child: index == _centerIndex
                  ? _buildCenterItem(index)
                  : _buildItem(index),
            );
          }),
        ),
      ),
    );
  }

  Widget _buildItem(int index) {
    final item = items[index];
    final bool selected = index == currentIndex;
    final Color color = selected ? ColorResources.brandOrange : ColorResources.navInactive;

    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: () => onTap(index),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            curve: Curves.easeOut,
            width: 40,
            height: 36,
            decoration: BoxDecoration(
              color: selected ? ColorResources.brandOrangeLight : Colors.transparent,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Stack(
              clipBehavior: Clip.none,
              alignment: Alignment.center,
              children: [
                Icon(selected ? item.activeIcon : item.icon, color: color, size: 24),
                if (item.badgeCount > 0)
                  Positioned(
                    top: -4,
                    right: -2,
                    child: _Badge(count: item.badgeCount),
                  ),
              ],
            ),
          ),
          const SizedBox(height: 4),
          Text(
            item.label.tr,
            style: TextStyle(
              fontSize: 12,
              color: color,
              fontWeight: selected ? FontWeight.w600 : FontWeight.w500,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCenterItem(int index) {
    final item = items[index];
    final bool selected = index == currentIndex;

    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: () => onTap(index),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.end,
        children: [
          Container(
            width: 52,
            height: 52,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: ColorResources.brandGradient,
              boxShadow: [
                BoxShadow(
                  color: ColorResources.brandOrange.withValues(alpha: selected ? 0.5 : 0.35),
                  blurRadius: selected ? 14 : 10,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: Icon(selected ? item.activeIcon : item.icon, color: Colors.white, size: 26),
          ),
          const SizedBox(height: 4),
          Text(
            item.label.tr,
            style: TextStyle(
              fontSize: 12,
              color: selected ? ColorResources.brandOrange : ColorResources.navInactive,
              fontWeight: selected ? FontWeight.w600 : FontWeight.w500,
            ),
          ),
        ],
      ),
    );
  }
}

class _Badge extends StatelessWidget {
  final int count;
  const _Badge({required this.count});

  @override
  Widget build(BuildContext context) {
    return Container(
      constraints: const BoxConstraints(minWidth: 16, minHeight: 16),
      padding: const EdgeInsets.symmetric(horizontal: 4),
      decoration: BoxDecoration(
        color: ColorResources.brandOrange,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: Colors.white, width: 1.5),
      ),
      alignment: Alignment.center,
      child: Text(
        count > 9 ? '9+' : '$count',
        style: const TextStyle(color: Colors.white, fontSize: 9, fontWeight: FontWeight.w700),
      ),
    );
  }
}
