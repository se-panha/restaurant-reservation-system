// ignore_for_file: prefer_const_constructors

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:restaurant_mobile_app/util/style.dart';
var obscureText = false.obs;
 void togglePasswordVisibility() {
    obscureText.value = !obscureText.value;
  }

class CustomListWidget  {
  //Todo: customListTileSettingScreen
  static Widget customListTileSettingScreen({
    required String title,
    required IconData icon,
    required bool trailing,
    bool isSwitched = false,
    required Function onPress,
    Function(bool)? onChange,
  }) {
    return  ListTile(
      leading: Icon(icon, color: ColorResources.blackColor,size: 22,),
      title: Text(title, style: textStyleMedium.copyWith( color: ColorResources.blackColor)),
      titleAlignment: ListTileTitleAlignment.center,
      trailing: trailing ? Switch(
        value: isSwitched,
        onChanged: onChange,
      ) : Icon(Icons.arrow_forward_ios, color: ColorResources.blackColor,size: 20,) ,
      onTap: () => onPress(),
    );
  }

  //Todo: Texformfield
  static Widget customTextformfield (
      {
        required bool isPassword,
        required String labelText,
        // required IconData icon,
        required Function(String) validator,
        required Function(String) onChanged,
        required Function suffixIcon,
        required TextInputType keyboardType,
        required bool obscureText,
        required TextInputAction textInputAction,
        required TextStyle style,
        required TextEditingController controller,
      }
      ){
    {
      return TextFormField(
          controller: controller,
          onChanged: onChanged,
          obscureText: obscureText,
          textInputAction: textInputAction,
          keyboardType: keyboardType,
          style: style,
          validator: (value) => validator(value!),
          decoration: InputDecoration(
            // prefixIcon: Icon(icon, color: Colors.grey),
            prefixIconColor: Colors.grey,
            suffixIcon:  suffixIcon(),
            //suffixIcon: isPassword ? IconButton(onPressed: (){}, icon: obscureText ? Icon(Icons.visibility_off_sharp) : Icon(Icons.visibility_outlined)) : SizedBox(),
            labelText:labelText,
            floatingLabelStyle: textStyleMedium.copyWith(color: ColorResources.blueColor),
            focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(10),
                borderSide: BorderSide(color: ColorResources.blueColor, width: 2),
        
            ),
            border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(10),
                borderSide: BorderSide(color: Colors.white, width: 2)),
            labelStyle: robotoMedium.copyWith(color: ColorResources.blackColor.withOpacity(0.5)),
          ),
        
      );
    }

  }

  //Todo: Texformfield
  static Widget customTextformfieldNoIcon (
      {
        required Function(String) validator,
        required Function(String) onChanged,
        required TextInputType keyboardType,
        required TextInputAction textInputAction,
        required TextStyle style,
        required TextEditingController controller,
      }
      ) {
    {
      return TextFormField(
        controller: controller,
        onChanged: onChanged,
        textInputAction: textInputAction,
        keyboardType: keyboardType,
        style: style,
        validator: (value) => validator(value!),
        decoration: InputDecoration(
          focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(10),
              borderSide: BorderSide(color: ColorResources.blueColor, width: 2)),
          border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(10.0),
              borderSide: BorderSide(color: Colors.white, width: 0)),
          filled: true,
          fillColor: ColorResources.whiteColor,
        ),
      );
    }
  }
}
