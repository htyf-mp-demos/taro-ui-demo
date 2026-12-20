import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Image, Text, View } from "@tarojs/components";
import * as TaroComponents from "@tarojs/components";
import Taro from "@tarojs/taro";
const SIZE_CLASS = {
  large: "large",
  normal: "normal",
  small: "small"
};
function AtAvatar({
  size = "normal",
  circle = false,
  text = "",
  image = "",
  customStyle = {},
  className = "",
  openData
}) {
  const isWEAPP = Taro.getEnv() === Taro.ENV_TYPE.WEAPP;
  const rootClassName = ["at-avatar"];
  const iconSize = SIZE_CLASS[size || "normal"];
  const classObject = {
    [`at-avatar--${iconSize}`]: iconSize,
    "at-avatar--circle": circle
  };
  let letter = "";
  if (text) letter = text[0];
  let elem;
  if (openData && openData.type === "userAvatarUrl" && isWEAPP && Taro.canIUse("open-data")) {
    const OpenData = TaroComponents.OpenData;
    elem = /* @__PURE__ */ React.createElement(OpenData, { type: openData.type });
  } else if (image) {
    elem = /* @__PURE__ */ React.createElement(Image, { className: "at-avatar__img", src: image });
  } else {
    elem = /* @__PURE__ */ React.createElement(Text, { className: "at-avatar__text" }, letter);
  }
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(rootClassName, classObject, className),
      style: customStyle
    },
    elem
  );
}
AtAvatar.propTypes = {
  size: PropTypes.oneOf(["large", "normal", "small"]),
  circle: PropTypes.bool,
  text: PropTypes.string,
  image: PropTypes.string,
  openData: PropTypes.object,
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string])
};
var avatar_default = AtAvatar;
export {
  avatar_default as default
};
//# sourceMappingURL=index.js.map