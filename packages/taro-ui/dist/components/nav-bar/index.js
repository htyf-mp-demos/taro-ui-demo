var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
import { mergeStyle, pxTransform } from "../../common/utils";
function AtNavBar({
  customStyle = "",
  className = "",
  fixed = false,
  border = true,
  color = "",
  leftIconType = "",
  leftText = "",
  title = "",
  rightFirstIconType = "",
  rightSecondIconType = "",
  children,
  onClickLeftIcon,
  onClickRgIconSt,
  onClickRgIconNd,
  onClickTitle
}) {
  const handleClickLeftView = (event) => {
    onClickLeftIcon && onClickLeftIcon(event);
  };
  const handleClickSt = (event) => {
    onClickRgIconSt && onClickRgIconSt(event);
  };
  const handleClickNd = (event) => {
    onClickRgIconNd && onClickRgIconNd(event);
  };
  const handleClickTitle = (event) => {
    onClickTitle && onClickTitle(event);
  };
  const linkStyle = { color };
  const defaultIconInfo = {
    customStyle: "",
    className: "",
    prefixClass: "at-icon",
    value: "",
    color: "",
    size: 24
  };
  const leftIconInfo = leftIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), leftIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: leftIconType });
  const leftIconClass = classNames(
    leftIconInfo.prefixClass,
    {
      [`${leftIconInfo.prefixClass}-${leftIconInfo.value}`]: leftIconInfo.value
    },
    leftIconInfo.className
  );
  const rightFirstIconInfo = rightFirstIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), rightFirstIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: rightFirstIconType });
  const rightFirstIconClass = classNames(
    rightFirstIconInfo.prefixClass,
    {
      [`${rightFirstIconInfo.prefixClass}-${rightFirstIconInfo.value}`]: rightFirstIconInfo.value
    },
    rightFirstIconInfo.className
  );
  const rightSecondIconInfo = rightSecondIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), rightSecondIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: rightSecondIconType });
  const rightSecondIconClass = classNames(
    rightSecondIconInfo.prefixClass,
    {
      [`${rightSecondIconInfo.prefixClass}-${rightSecondIconInfo.value}`]: rightSecondIconInfo.value
    },
    rightSecondIconInfo.className
  );
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(
        {
          "at-nav-bar": true,
          "at-nav-bar--fixed": fixed,
          "at-nav-bar--no-border": !border
        },
        className
      ),
      style: customStyle
    },
    /* @__PURE__ */ React.createElement(
      View,
      {
        className: "at-nav-bar__left-view",
        onClick: handleClickLeftView,
        style: linkStyle
      },
      leftIconType && /* @__PURE__ */ React.createElement(
        Text,
        {
          className: leftIconClass,
          style: mergeStyle(
            {
              color: leftIconInfo.color,
              fontSize: `${pxTransform(
                parseInt(leftIconInfo.size.toString()) * 2
              )}`
            },
            leftIconInfo.customStyle
          )
        }
      ),
      /* @__PURE__ */ React.createElement(Text, { className: "at-nav-bar__text" }, leftText)
    ),
    /* @__PURE__ */ React.createElement(View, { className: "at-nav-bar__title", onClick: handleClickTitle }, title || children),
    /* @__PURE__ */ React.createElement(View, { className: "at-nav-bar__right-view" }, /* @__PURE__ */ React.createElement(
      View,
      {
        className: classNames({
          "at-nav-bar__container": true,
          "at-nav-bar__container--hide": !rightSecondIconType
        }),
        style: linkStyle,
        onClick: handleClickNd
      },
      rightSecondIconType && /* @__PURE__ */ React.createElement(
        Text,
        {
          className: rightSecondIconClass,
          style: mergeStyle(
            {
              color: rightSecondIconInfo.color,
              fontSize: `${pxTransform(
                parseInt(rightSecondIconInfo.size.toString()) * 2
              )}`
            },
            rightSecondIconInfo.customStyle
          )
        }
      )
    ), /* @__PURE__ */ React.createElement(
      View,
      {
        className: classNames({
          "at-nav-bar__container": true,
          "at-nav-bar__container--hide": !rightFirstIconType
        }),
        style: linkStyle,
        onClick: handleClickSt
      },
      rightFirstIconType && /* @__PURE__ */ React.createElement(
        Text,
        {
          className: rightFirstIconClass,
          style: mergeStyle(
            {
              color: rightFirstIconInfo.color,
              fontSize: `${pxTransform(
                parseInt(rightFirstIconInfo.size.toString()) * 2
              )}`
            },
            rightFirstIconInfo.customStyle
          )
        }
      )
    ))
  );
}
AtNavBar.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  fixed: PropTypes.bool,
  border: PropTypes.bool,
  color: PropTypes.string,
  leftIconType: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  leftText: PropTypes.string,
  title: PropTypes.string,
  rightFirstIconType: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  rightSecondIconType: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object
  ]),
  onClickLeftIcon: PropTypes.func,
  onClickRgIconSt: PropTypes.func,
  onClickRgIconNd: PropTypes.func,
  onClickTitle: PropTypes.func
};
var nav_bar_default = AtNavBar;
export {
  nav_bar_default as default
};
//# sourceMappingURL=index.js.map