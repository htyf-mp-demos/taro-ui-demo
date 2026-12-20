import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Button, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import AtLoading from "../loading/index";
const SIZE_CLASS = {
  normal: "normal",
  small: "small"
};
const TYPE_CLASS = {
  primary: "primary",
  secondary: "secondary"
};
function AtButton({
  size = "normal",
  type,
  circle = false,
  full = false,
  loading = false,
  disabled = false,
  customStyle = {},
  className,
  children,
  formType,
  openType,
  lang = "en",
  sessionFrom = "",
  sendMessageTitle = "",
  sendMessagePath = "",
  sendMessageImg = "",
  showMessageCard = false,
  appParameter = "",
  onClick,
  onGetUserInfo,
  onContact,
  onGetPhoneNumber,
  onError,
  onOpenSetting
}) {
  const isWEB = Taro.getEnv() === Taro.ENV_TYPE.WEB;
  const isWEAPP = Taro.getEnv() === Taro.ENV_TYPE.WEAPP;
  const isALIPAY = Taro.getEnv() === Taro.ENV_TYPE.ALIPAY;
  const handleClick = (event) => {
    if (!disabled) {
      onClick && onClick(event);
    }
  };
  const handleGetUserInfo = (event) => {
    onGetUserInfo && onGetUserInfo(event);
  };
  const handleContact = (event) => {
    onContact && onContact(event);
  };
  const handleGetPhoneNumber = (event) => {
    onGetPhoneNumber && onGetPhoneNumber(event);
  };
  const handleError = (event) => {
    onError && onError(event);
  };
  const handleOpenSetting = (event) => {
    onOpenSetting && onOpenSetting(event);
  };
  const buttonType = type != null ? type : "";
  const rootClassName = ["at-button"];
  const classObject = {
    [`at-button--${SIZE_CLASS[size]}`]: SIZE_CLASS[size],
    "at-button--disabled": disabled,
    [`at-button--${buttonType}`]: buttonType ? TYPE_CLASS[buttonType] : false,
    "at-button--circle": circle,
    "at-button--full": full
  };
  const loadingColor = type === "primary" ? "#fff" : "";
  const loadingSize = size === "small" ? "30" : 0;
  let loadingComponent = null;
  if (loading) {
    loadingComponent = /* @__PURE__ */ React.createElement(View, { className: "at-button__icon" }, /* @__PURE__ */ React.createElement(AtLoading, { color: loadingColor, size: loadingSize }));
    rootClassName.push("at-button--icon");
  }
  const webButton = /* @__PURE__ */ React.createElement(
    Button,
    {
      className: "at-button__wxbutton",
      lang,
      formType
    }
  );
  const button = /* @__PURE__ */ React.createElement(
    Button,
    {
      className: "at-button__wxbutton",
      formType,
      openType,
      lang,
      sessionFrom,
      sendMessageTitle,
      sendMessagePath,
      sendMessageImg,
      showMessageCard,
      appParameter,
      onGetUserInfo: handleGetUserInfo,
      onGetPhoneNumber: handleGetPhoneNumber,
      onOpenSetting: handleOpenSetting,
      onError: handleError,
      onContact: handleContact
    }
  );
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(rootClassName, classObject, className),
      style: customStyle,
      onClick: handleClick
    },
    isWEB && !disabled && webButton,
    isWEAPP && !disabled && button,
    isALIPAY && !disabled && button,
    loadingComponent,
    /* @__PURE__ */ React.createElement(View, { className: "at-button__text" }, children)
  );
}
AtButton.propTypes = {
  size: PropTypes.oneOf(["normal", "small"]),
  type: PropTypes.oneOf(["primary", "secondary", ""]),
  circle: PropTypes.bool,
  full: PropTypes.bool,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  formType: PropTypes.oneOf(["submit", "reset", ""]),
  openType: PropTypes.oneOf([
    "contact",
    "share",
    "getUserInfo",
    "getPhoneNumber",
    "launchApp",
    "openSetting",
    "feedback",
    "getRealnameAuthInfo",
    "getAuthorize",
    "contactShare",
    ""
  ]),
  lang: PropTypes.string,
  sessionFrom: PropTypes.string,
  sendMessageTitle: PropTypes.string,
  sendMessagePath: PropTypes.string,
  sendMessageImg: PropTypes.string,
  showMessageCard: PropTypes.bool,
  appParameter: PropTypes.string,
  onGetUserInfo: PropTypes.func,
  onContact: PropTypes.func,
  onGetPhoneNumber: PropTypes.func,
  onError: PropTypes.func,
  onOpenSetting: PropTypes.func
};
var button_default = AtButton;
export {
  button_default as default
};
//# sourceMappingURL=index.js.map