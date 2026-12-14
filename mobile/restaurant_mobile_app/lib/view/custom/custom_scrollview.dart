import 'package:flutter/widgets.dart';

class CustomScrollPhysics extends ScrollPhysics {
  CustomScrollPhysics({ScrollPhysics? parent}) : super(parent: parent);

  @override
  CustomScrollPhysics applyTo(ScrollPhysics? ancestor) {
    return CustomScrollPhysics(parent: buildParent(ancestor));
  }

  @override
  double applyBoundaryConditions(ScrollMetrics position, double value) {
    // If scrolling up (bouncing effect allowed)
    if (value < position.pixels && position.pixels <= position.maxScrollExtent) {
      return 0.0; // Allow bouncing
    }
    // If scrolling down (prevent bounce)
    if (value > position.pixels && position.pixels <= position.maxScrollExtent) {
      return value - position.pixels; // Clamping scroll effect
    }
    return 0.0;
  }
}
