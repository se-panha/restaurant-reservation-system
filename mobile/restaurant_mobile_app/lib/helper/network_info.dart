import 'dart:io';
import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:flutter/material.dart';
import 'package:restaurant_mobile_app/view/custom/custom_show_snakbar.dart';

class NetworkInfo {
  final Connectivity connectivity;
  NetworkInfo(this.connectivity);

  Future<bool> get isConnected async {
    final List<ConnectivityResult> result = await connectivity.checkConnectivity();
    return !result.contains(ConnectivityResult.none);
  }

  static void checkConnectivity(BuildContext context) {
    bool firstTime = true;
    Connectivity().onConnectivityChanged.listen((List<ConnectivityResult> result) async {
      if (!firstTime) {
        bool isNotConnected = result.contains(ConnectivityResult.none)
            ? true
            : !await _updateConnectivityStatus();
        if (!context.mounted) return;
        if (!isNotConnected) ScaffoldMessenger.of(context).hideCurrentSnackBar();
        customShowSnackBar(isNotConnected ? "No Connection" : "Connected", context, isError: isNotConnected);
      }
      firstTime = false;
    });
  }

  static Future<bool> _updateConnectivityStatus() async {
    try {
      final List<InternetAddress> result = await InternetAddress.lookup('google.com');
      return result.isNotEmpty && result[0].rawAddress.isNotEmpty;
    } catch (_) {
      return false;
    }
  }
}
