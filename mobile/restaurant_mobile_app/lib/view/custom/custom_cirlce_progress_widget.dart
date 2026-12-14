

import 'dart:math';

import 'package:flutter/cupertino.dart';

class CircleProgress extends CustomPainter {

  CircleProgress({
    required this.currentProgress,
    required this.backgroundColor,
    required this.color,
    required this.radius,
    required this.strokeCircle
  });

  final double strokeCircle;
  double currentProgress;
  final Color backgroundColor;
  final Color color;
  final double radius;


  @override
  void paint(Canvas canvas, Size size) {
    Paint paint = Paint()
      ..strokeWidth = strokeCircle
      ..color = backgroundColor ?? Color(0xff000000)
      ..style  = PaintingStyle.stroke;

    Offset center = Offset(size.width * 0.5, size.height * 0.5);
    canvas.drawCircle(center, radius, paint);

    Paint animationArc = Paint()
      ..strokeWidth = strokeCircle
      ..color = color ?? Color(0xffffffff)
      ..style  = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;

    double angle = 2 * pi * (currentProgress/100);
    canvas.drawArc(Rect.fromCircle(center: center, radius: radius), pi/2, angle, false, animationArc);

  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) {
    // TODO: implement shouldRepaint
    return true;
  }

}