// ignore_for_file: prefer_const_constructors, must_be_immutable

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:restaurant_mobile_app/util/color_resources.dart';
import 'package:restaurant_mobile_app/util/dimensions.dart';
import 'package:restaurant_mobile_app/util/scale_text_size.dart';
import 'package:restaurant_mobile_app/util/style.dart';

// Todo: CustomTextFieldWidget
class CustomTextFieldWidget extends StatefulWidget {

  final TextEditingController textEditingController;
  final String? label;
  final bool isPhoneNumber;
  final bool isShowSuffix;
  final bool isClear;
  final bool isObscureText;
  final BorderSide border;
  final int maxLine;
  final Function(String value)? onChange;
  final Function(String value)? onSubmitted;
  final Function()? onPress;
  final String? Function(String?) onValidate;
  final bool isTypingCompleted;
  final FocusNode? focusNode;
  bool isDone;
  bool isBottom;

  CustomTextFieldWidget(
    this.textEditingController,
    {
      super.key,
      this.label,
      this.isPhoneNumber = true,
      this.isShowSuffix = false,
      this.isClear = false,
      this.isObscureText = false,
      this.border = const BorderSide(color: Colors.black),
      this.maxLine = 1,
      this.onChange,
      this.onSubmitted,
      this.onPress,
      required this.onValidate,
      this.isTypingCompleted = false,
      this.focusNode,
      this.isDone = false, required String hintText, required IconData icon,
      this.isBottom = true,
    }
  );

  @override
  State<CustomTextFieldWidget> createState() => _CustomTextFieldState();
}

class _CustomTextFieldState extends State<CustomTextFieldWidget> {

  FontSizeText fontSize = FontSizeText(Get.context!);
  @override
  Widget build(BuildContext context) {
    return TextFormField(
      textAlign: TextAlign.start,
      textAlignVertical: widget.isBottom ? TextAlignVertical.bottom : TextAlignVertical.top,
      controller: widget.textEditingController,
      keyboardType: widget.isPhoneNumber ? TextInputType.phone : TextInputType.text,
      validator: widget.onValidate,
      maxLines: widget.maxLine,
      focusNode: widget.focusNode,
      obscuringCharacter: "*",
      style: textStyleRegular.copyWith(
        fontSize: widget.isObscureText ? fontSize.fontSizeDefault : fontSize.fontSizeDefault,
        letterSpacing: widget.isObscureText ? 0 : 0,
        color: ColorResources.blackColor,
      ),
      onChanged: widget.onChange,
      onFieldSubmitted: widget.onSubmitted,
      obscureText: widget.isObscureText,
      textInputAction: widget.isDone ? TextInputAction.done : TextInputAction.next,
      decoration: InputDecoration(
        enabledBorder: UnderlineInputBorder(
          borderSide: BorderSide(color: Colors.grey),
        ),
        focusedBorder: UnderlineInputBorder(
          borderSide: BorderSide(color:widget.border.color),
        ),
        contentPadding: EdgeInsets.symmetric(vertical: 4),
        filled: widget.isTypingCompleted ? false : true,
        fillColor: ColorResources.transparentColor,
        floatingLabelBehavior: FloatingLabelBehavior.auto,
        labelStyle: robotoMedium.copyWith(color: ColorResources.blackColor,fontSize: fontSize.fontSizeDefault),
        prefix: Text(""),
        hintText: widget.label,
        hintStyle: textStyleRegular.copyWith(color: ColorResources.greyColor,fontSize: fontSize.fontSizeDefault),
        suffix: Text(""),
        suffixIcon: widget.isShowSuffix ? Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            SizedBox(width: Dimensions.paddingSizeDefault),
            IconButton(
              iconSize: 24,
              splashColor: Colors.transparent,
              icon: ImageIcon(AssetImage(widget.isObscureText ? "assets/icons/eye_off.png" : "assets/icons/eye.png"), color: Colors.grey),
              onPressed: widget.onPress,
            ),
          ],
        ) : SizedBox.shrink(),
      ),
      cursorColor: Colors.black45,
    );
  }
}
class CustomTextFieldEditWidget extends StatefulWidget {
  final TextEditingController textEditingController;
  final double padding;
  final String hinText;
  final void Function(dynamic) onChange;
  final Function()? onTap;
  final bool isSuffixIcon;
  final String? Function(String?) validate;
  final String? suffixIcon;
  final TextStyle? hintStyle;
  final bool isDone;
  final bool isReadOnly;
  final Color borderColor;
  final bool isNumber;
  final FocusNode? focusNode; // Added optional FocusNode
  final int maxLine;
  final dynamic formatLimit;

  const CustomTextFieldEditWidget({
    super.key,
    required this.textEditingController,
    required this.padding,
    required this.hinText,
    required this.onChange,
    this.onTap,
    required this.isSuffixIcon,
    required this.validate,
    this.suffixIcon = "",
    this.isDone = false,
    this.isReadOnly = false,
    this.borderColor = ColorResources.transparentColor,
    this.hintStyle,
    this.isNumber = false,
    this.focusNode, // Initialize the optional FocusNode
    this.maxLine = 1,
    this.formatLimit = null,
  });

  @override
  State<CustomTextFieldEditWidget> createState() => _CustomTextFieldEditWidgetState();
}

class _CustomTextFieldEditWidgetState extends State<CustomTextFieldEditWidget> {
  FontSizeText fontSize = FontSizeText(Get.context!);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(bottom: widget.padding),
      child: TextFormField(
        controller: widget.textEditingController,
        focusNode: widget.focusNode, // Use the FocusNode if provided
        keyboardType: widget.isNumber ? TextInputType.numberWithOptions(decimal: true) : TextInputType.text,
        textAlign: TextAlign.start,
        textAlignVertical: TextAlignVertical.center,
        textInputAction: widget.isDone ? TextInputAction.done : TextInputAction.next,
        minLines: 1,
        maxLines: widget.maxLine > 1 ? null : 1,
        decoration: InputDecoration(
          contentPadding: EdgeInsets.symmetric(vertical: 0.0, horizontal: 12.0),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide(color: widget.borderColor, width: 0.0),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10),
            borderSide: BorderSide(color: widget.borderColor, width: 0.0),
          ),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10.0),
            borderSide: BorderSide(color: widget.borderColor, width: 0.0),
          ),
          filled: true,
          fillColor: ColorResources.greyBackgroundColor,
          hintText: widget.hinText,
          hintStyle: widget.hintStyle ?? textStyleRegular.copyWith(color: ColorResources.greyColor, fontSize: fontSize.fontSizeMedium),
          labelStyle: textStyleRegular.copyWith(color: ColorResources.blackColor, fontSize: fontSize.fontSizeDefault),
          suffixIcon: widget.isSuffixIcon && !widget.isReadOnly || widget.suffixIcon!.isNotEmpty
              ? SizedBox(
            width: 20,
            height: 20,
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: ImageIcon(
                AssetImage(widget.suffixIcon!.isEmpty ? "assets/icons/edit.png" : "${widget.suffixIcon}"),
                color: ColorResources.blackColor.withOpacity(0.8),
                size: 20,
              ),
            ),
          )
              : SizedBox.shrink(),
        ),
        inputFormatters: [
          LengthLimitingTextInputFormatter(widget.formatLimit),
        ],
        style: textStyleRegular.copyWith(
          fontSize: fontSize.fontSizeDefault,
          color: ColorResources.blackColor,
        ),
        readOnly: widget.isReadOnly,
        onChanged: widget.onChange,
        validator: widget.validate,
        onTap: widget.onTap,
      ),
    );
  }
}

