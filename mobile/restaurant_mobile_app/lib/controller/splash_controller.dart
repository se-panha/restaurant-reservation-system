import 'package:get/get.dart';

class SplashController extends GetxController implements GetxService {

  int _selectedIndex = 0;
  int get selectedIndex => _selectedIndex;
  String appStoreLink = "";
  String playStoreLink = "";
  String newVersion = "";
  String oldVersion = "";
  bool isUpdateVersion = false;
  bool updateAgain = true;
  bool forceUpdate = false;
  bool _isServeError = false;
  bool _isAppMaintenance = false;

  setStatusServer(bool value) => _isServeError = value;
  setStatusApp(bool value) => _isAppMaintenance = value;
  bool get isServeError => _isServeError;
  bool get isAppMaintenance => _isAppMaintenance;

  changeIndex(int index) {
    _selectedIndex = index;
    update();
  }

  void printAllVariables() {
    print("==========================================");
    print('App Store Link: ==========> $appStoreLink');
    print('Play Store Link:==========> $playStoreLink');
    print('Store Version:  ==========> $newVersion');
    print('Device Version: ==========> $oldVersion');
    print('Is Update Version:========> $isUpdateVersion');
    print('Is Update Again:==========> $updateAgain');
    print('Is Force Update ==========> $forceUpdate');
    print('Is Server Error:==========> $_isServeError');
    print('Is App Maintenance:=======> $_isAppMaintenance');
    print("==========================================");
  }

}