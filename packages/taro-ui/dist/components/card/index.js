var __defProp = Object.defineProperty;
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
import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Image, Text, View } from "@tarojs/components";
function AtCard({
  title = "",
  note = "",
  extra,
  extraStyle = {},
  thumb = "",
  isFull = false,
  icon,
  renderIcon,
  className,
  children,
  onClick
}) {
  const handleClick = (args) => {
    if (typeof onClick === "function") {
      onClick(args);
    }
  };
  const rootClass = classNames(
    "at-card",
    {
      "at-card--full": isFull
    },
    className
  );
  const iconClass = classNames({
    "at-icon": true,
    [`at-icon-${icon && icon.value}`]: icon && icon.value,
    "at-card__header-icon": true
  });
  const iconStyle = {
    color: icon && icon.color || "",
    fontSize: icon && `${icon.size}px` || ""
  };
  return /* @__PURE__ */ React.createElement(View, { onClick: handleClick, className: rootClass }, /* @__PURE__ */ React.createElement(View, { className: "at-card__header" }, thumb && /* @__PURE__ */ React.createElement(View, { className: "at-card__header-thumb" }, /* @__PURE__ */ React.createElement(
    Image,
    {
      className: "at-card__header-thumb-info",
      mode: "scaleToFill",
      src: thumb
    }
  )), renderIcon || "", !thumb && icon && icon.value && /* @__PURE__ */ React.createElement(Text, { className: iconClass, style: iconStyle }), /* @__PURE__ */ React.createElement(Text, { className: "at-card__header-title" }, title), extra && /* @__PURE__ */ React.createElement(View, { style: __spreadValues({}, extraStyle), className: "at-card__header-extra" }, extra)), /* @__PURE__ */ React.createElement(View, { className: "at-card__content" }, /* @__PURE__ */ React.createElement(View, { className: "at-card__content-info" }, children), note && /* @__PURE__ */ React.createElement(View, { className: "at-card__content-note" }, note)));
}
AtCard.propTypes = {
  note: PropTypes.string,
  isFull: PropTypes.bool,
  thumb: PropTypes.string,
  title: PropTypes.string,
  extra: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  icon: PropTypes.object,
  onClick: PropTypes.func,
  renderIcon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  extraStyle: PropTypes.object
  // 自定义extra样式
};
export {
  AtCard as default
};
//# sourceMappingURL=index.js.map