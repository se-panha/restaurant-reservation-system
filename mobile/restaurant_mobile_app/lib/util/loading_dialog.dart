// ignore_for_file: prefer_const_literals_to_create_immutables, prefer_const_constructors, deprecated_member_use

import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';

Future<void> loadingDialogs(BuildContext context) async {
  return showDialog(
    context: context,
    barrierDismissible: false,
    builder: (BuildContext context) {
      return WillPopScope(
          onWillPop: () async => false,
          child: SimpleDialog(
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12.0)),
              backgroundColor: ColorResources.transparentColor,
              elevation: 0,
              children: const <Widget>[
                Center(child: CupertinoActivityIndicator(radius: 20),)
              ]
          )
      );
      /*return WillPopScope(
        onWillPop: () async => false,
        child: SimpleDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12.0)),
          backgroundColor: ColorResources.greyBackgroundColor,
          children: <Widget>[
            Center(
              child: Column(
                children: [
                  CupertinoActivityIndicator(radius: 20),
                  SizedBox(height: 24),
                  Text("Please Wait....", style: textStyleRegular.copyWith(color: ColorResources.primaryColor, fontSize: 14.0))
                ]
              ),
            )
          ]
        )
      );*/
    }
  );
}