import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:shimmer/shimmer.dart';

import 'custom_cirlce_progress_widget.dart';

class BannerPlaceholder extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      height: 200.0,
      color: ColorResources.greyBackgroundColor,
    );
  }
}

class TitlePlaceholder extends StatelessWidget {
  final double width;

  TitlePlaceholder({required this.width});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: width,
      height: 20.0,
      color: ColorResources.greyBackgroundColor,
    );
  }
}

enum ContentLineType { oneLine, twoLines, threeLines }

class ContentPlaceholder extends StatelessWidget {
  final ContentLineType lineType;

  ContentPlaceholder({required this.lineType});

  @override
  Widget build(BuildContext context) {
    int lineCount;
    switch (lineType) {
      case ContentLineType.twoLines:
        lineCount = 2;
        break;
      case ContentLineType.threeLines:
        lineCount = 3;
        break;
      default:
        lineCount = 1;
        break;
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: List.generate(lineCount, (index) {
        return Container(
          width: double.infinity,
          height: 14.0,
          margin: EdgeInsets.only(bottom: 8.0),
          decoration: BoxDecoration(
            color: ColorResources.greyBackgroundColor,
            borderRadius: BorderRadius.all(Radius.circular(8.0)),
          ),
        );
      }),
    );
  }
}

class DropdownPlaceholder extends StatelessWidget {

  DropdownPlaceholder({super.key, });

  @override
  Widget build(BuildContext context) {

    return Container(
      width: double.infinity,
      height: 35.0,
      margin: EdgeInsets.only(bottom: 8.0),
      decoration: BoxDecoration(
        color: ColorResources.greyBackgroundColor,
        borderRadius: BorderRadius.all(Radius.circular(12.0)),
      ),
    );
  }
}

class LogoPlaceholder extends StatelessWidget {
  final double size;
  const LogoPlaceholder({super.key, required this.size});

  @override
  Widget build(BuildContext context) {

    return Container(
      width: size,
      height: size,
      margin: EdgeInsets.only(bottom: 8.0),
      decoration: BoxDecoration(
        color: ColorResources.greyBackgroundColor,
        shape: BoxShape.circle
      ),
    );
  }
}

class ScholarshipPlaceholder extends StatelessWidget {
  const ScholarshipPlaceholder({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: Get.width,
      height: 190,
      decoration: BoxDecoration(
          borderRadius: BorderRadius.all(Radius.circular(12.0)),
          color: ColorResources.greyBackgroundColor,
          border: Border.all(width: 0.8,color: ColorResources.greyBackgroundColor)
      ),
    );
  }
}

class CustomShimmerLoadingWidget {

  static SliverToBoxAdapter profileLoading(BuildContext context) {
    return SliverToBoxAdapter(
      child: Column(
        children: [
          Column(
            children: [
              Container(
                alignment: Alignment.center,
                width: Get.width,
                height: 130,
                child: Stack(
                  alignment: Alignment.bottomCenter,
                  children: [
                    Center(
                      child: Container(
                        decoration: BoxDecoration(
                          border: Border.all(width: 0.8, color: ColorResources.greyColor),
                          shape: BoxShape.circle,
                        ),
                        child: Container(
                          decoration: BoxDecoration(
                            border: Border.all(width: 0, color: ColorResources.greyColor),
                            shape: BoxShape.circle,
                          ),
                          child: Wrap(
                            children: [
                              Padding(
                                padding: const EdgeInsets.all(0.80),
                                child: CustomPaint(
                                  foregroundPainter: CircleProgress(
                                    strokeCircle: 5,
                                    backgroundColor: ColorResources.whiteColor,
                                    color: ColorResources.primaryColor,
                                    currentProgress: 0,
                                    radius: 50,
                                  ),
                                  child: CircleAvatar(
                                    backgroundColor: ColorResources.greyBackgroundColor,
                                    radius: 50,
                                    child: Padding(
                                      padding: const EdgeInsets.all(0.0),
                                      child: Shimmer.fromColors(
                                        baseColor: Colors.grey[300]!,
                                        highlightColor: Colors.grey[100]!,
                                        child: CircleAvatar(
                                          radius: 50,
                                          backgroundColor: Colors.grey[200]!,
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                    // Static Completion Text (Shimmer Effect)
                    Positioned(
                      bottom: 2.0,
                      child: Shimmer.fromColors(
                        baseColor: Colors.grey[300]!,
                        highlightColor: Colors.grey[100]!,
                        child: Container(
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.all(Radius.circular(8.0)),
                            color: Colors.grey[200]!,
                          ),
                        ),
                      ),
                    ),
                    // Static Edit Icon (Shimmer Effect)
                    Positioned(
                      bottom: 80,
                      left: Get.width * 0.5 + 24,
                      child: Shimmer.fromColors(
                        baseColor: Colors.grey[300]!,
                        highlightColor: Colors.grey[100]!,
                        child: Container(
                          alignment: Alignment.center,
                          decoration: BoxDecoration(
                            color: ColorResources.whiteColor,
                            shape: BoxShape.circle,
                          ),
                          child: ImageIcon(
                            AssetImage("assets/icons/edit.png"),
                            size: 30,
                            color: ColorResources.blackColor,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              Shimmer.fromColors(
                baseColor: Colors.grey[300]!,
                highlightColor: Colors.grey[100]!,
                child: Container(
                  height: 24,
                  width: Get.width * 0.3,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.all(Radius.circular(8.0)),
                    color: Colors.grey[200]!,
                  ),
                ),
              ),
              SizedBox(
                height: 14.0,
                width: Get.width,
              ),
            ],
          ),
          Wrap(
            children: [
              Shimmer.fromColors(
                baseColor: Colors.grey[300]!,
                highlightColor: Colors.grey[100]!,
                child: Container(
                  margin: EdgeInsets.only(top: 10.0, left: 16.0, right: 16.0),
                  height: 80,
                  width: Get.width,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.all(Radius.circular(12.0)),
                    color: Colors.grey[200]!,
                  ),
                ),
              ),
              Shimmer.fromColors(
                baseColor: Colors.grey[300]!,
                highlightColor: Colors.grey[100]!,
                child: Container(
                  margin: EdgeInsets.only(top: 16.0, left: 16.0, right: 16.0),
                  height: 220,
                  width: Get.width,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.all(Radius.circular(12.0)),
                    color: Colors.grey[200]!,
                  ),
                ),
              ),
              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Shimmer.fromColors(
                    baseColor: Colors.grey[300]!,
                    highlightColor: Colors.grey[100]!,
                    child: Container(
                      margin: EdgeInsets.only(top: 10.0, left: 12.0),
                      height: 6,
                      width: 32,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.all(Radius.circular(8.0)),
                        color: Colors.grey[200]!,
                      ),
                    ),
                  ),
                  Shimmer.fromColors(
                    baseColor: Colors.grey[300]!,
                    highlightColor: Colors.grey[100]!,
                    child: Container(
                      margin: EdgeInsets.only(top: 10.0, left: 12.0),
                      height: 6,
                      width: 32,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.all(Radius.circular(8.0)),
                        color: Colors.grey[200]!,
                      ),
                    ),
                  ),
                  Shimmer.fromColors(
                    baseColor: Colors.grey[300]!,
                    highlightColor: Colors.grey[100]!,
                    child: Container(
                      margin: EdgeInsets.only(top: 10.0, left: 12.0,bottom: 12.0),
                      height: 6,
                      width: 32,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.all(Radius.circular(8.0)),
                        color: Colors.grey[200]!,
                      ),
                    ),
                  ),
                ],
              ),
              Shimmer.fromColors(
                baseColor: Colors.grey[300]!,
                highlightColor: Colors.grey[100]!,
                child: Container(
                  margin: EdgeInsets.only(top: 16.0, left: 16.0, right: 16.0,bottom: 8),
                  height: 24,
                  width: Get.width * 0.45,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.all(Radius.circular(8.0)),
                    color: Colors.grey[200]!,
                  ),
                ),
              ),
              Shimmer.fromColors(
                baseColor: Colors.grey[300]!,
                highlightColor: Colors.grey[100]!,
                child: Container(
                  margin: EdgeInsets.only(top: 10.0, left: 16.0, right: 16.0),
                  height: 80,
                  width: Get.width,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.all(Radius.circular(12.0)),
                    color: Colors.grey[200]!,
                  ),
                ),
              ),
              Shimmer.fromColors(
                baseColor: Colors.grey[300]!,
                highlightColor: Colors.grey[100]!,
                child: Container(
                  margin: EdgeInsets.only(top: 10.0, left: 16.0, right: 16.0),
                  height: 80,
                  width: Get.width,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.all(Radius.circular(12.0)),
                    color: Colors.grey[200]!,
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

}

