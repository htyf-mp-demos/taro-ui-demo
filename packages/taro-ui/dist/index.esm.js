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

// src/components/action-sheet/index.tsx
import classNames4 from "classnames";
import PropTypes2 from "prop-types";
import React4, { useEffect, useRef, useState } from "react";
import { View as View4 } from "@tarojs/components";

// src/components/action-sheet/body/index.tsx
import classNames from "classnames";
import React from "react";
import { View } from "@tarojs/components";
function AtActionSheetBody({
  className,
  children
}) {
  const rootClass = classNames("at-action-sheet__body", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, children);
}
var body_default = AtActionSheetBody;

// src/components/action-sheet/footer/index.tsx
import classNames2 from "classnames";
import PropTypes from "prop-types";
import React2 from "react";
import { View as View2 } from "@tarojs/components";
function AtActionSheetFooter({
  className,
  children,
  onClick
}) {
  const handleClick = (...args) => {
    if (typeof onClick === "function") {
      onClick(...args);
    }
  };
  const rootClass = classNames2("at-action-sheet__footer", className);
  return /* @__PURE__ */ React2.createElement(View2, { onClick: handleClick, className: rootClass }, children);
}
AtActionSheetFooter.propTypes = {
  onClick: PropTypes.func
};
var footer_default = AtActionSheetFooter;

// src/components/action-sheet/header/index.tsx
import classNames3 from "classnames";
import React3 from "react";
import { View as View3 } from "@tarojs/components";
function AtActionSheetHeader({
  className,
  children
}) {
  const rootClass = classNames3("at-action-sheet__header", className);
  return /* @__PURE__ */ React3.createElement(View3, { className: rootClass }, children);
}
var header_default = AtActionSheetHeader;

// src/components/action-sheet/index.tsx
function AtActionSheet({
  title = "",
  cancelText = "",
  isOpened = false,
  className,
  children,
  onClose,
  onCancel
}) {
  const [_isOpened, setIsOpened] = useState(isOpened);
  const prevIsOpenedPropRef = useRef(isOpened);
  const handleClose = () => {
    if (typeof onClose === "function") {
      onClose();
    }
  };
  useEffect(() => {
    if (prevIsOpenedPropRef.current !== isOpened) {
      setIsOpened((prev) => {
        if (isOpened !== prev) {
          if (!isOpened) {
            handleClose();
          }
          return isOpened;
        }
        return prev;
      });
      prevIsOpenedPropRef.current = isOpened;
    }
  }, [isOpened]);
  const close = () => {
    setIsOpened(false);
    handleClose();
  };
  const handleCancel = () => {
    if (typeof onCancel === "function") {
      return onCancel();
    }
    close();
  };
  const handleTouchMove = (e) => {
    e.stopPropagation();
    e.preventDefault();
  };
  const rootClass = classNames4(
    "at-action-sheet",
    {
      "at-action-sheet--active": _isOpened
    },
    className
  );
  return /* @__PURE__ */ React4.createElement(View4, { className: rootClass, onTouchMove: handleTouchMove }, /* @__PURE__ */ React4.createElement(View4, { onClick: close, className: "at-action-sheet__overlay" }), /* @__PURE__ */ React4.createElement(View4, { className: "at-action-sheet__container" }, title && /* @__PURE__ */ React4.createElement(header_default, null, title), /* @__PURE__ */ React4.createElement(body_default, null, children), cancelText && /* @__PURE__ */ React4.createElement(footer_default, { onClick: handleCancel }, cancelText)));
}
AtActionSheet.propTypes = {
  title: PropTypes2.string,
  onClose: PropTypes2.func,
  onCancel: PropTypes2.func,
  isOpened: PropTypes2.bool.isRequired,
  cancelText: PropTypes2.string
};
var action_sheet_default = AtActionSheet;

// src/components/action-sheet/body/item/index.tsx
import classNames5 from "classnames";
import PropTypes3 from "prop-types";
import React5 from "react";
import { View as View5 } from "@tarojs/components";
function AtActionSheetItem({
  className,
  children,
  onClick
}) {
  const handleClick = (args) => {
    if (typeof onClick === "function") {
      onClick(args);
    }
  };
  const rootClass = classNames5("at-action-sheet__item", className);
  return /* @__PURE__ */ React5.createElement(View5, { className: rootClass, onClick: handleClick }, children);
}
AtActionSheetItem.propTypes = {
  onClick: PropTypes3.func
};
var item_default = AtActionSheetItem;

// src/components/activity-indicator/index.tsx
import classNames6 from "classnames";
import PropTypes5 from "prop-types";
import React8 from "react";
import { Text, View as View7 } from "@tarojs/components";

// src/components/loading/index.tsx
import PropTypes4 from "prop-types";
import React7 from "react";
import { View as View6 } from "@tarojs/components";

// src/common/utils.ts
import Taro from "@tarojs/taro";
import React6 from "react";
var ENV = Taro.getEnv();
function delay(delayTime = 25) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, delayTime);
  });
}
function delayQuerySelector(selectorStr, delayTime = 500) {
  return new Promise((resolve) => {
    Taro.nextTick(() => {
      const selector = Taro.createSelectorQuery();
      delay(delayTime).then(() => {
        selector.select(selectorStr).boundingClientRect().exec((res) => {
          resolve(res);
        });
      });
    });
  });
}
function delayGetClientRect({ selectorStr, delayTime = 500 }) {
  const selector = Taro.createSelectorQuery();
  return new Promise((resolve) => {
    delay(delayTime).then(() => {
      selector.select(selectorStr).boundingClientRect().exec((res) => {
        resolve(res);
      });
    });
  });
}
function uuid(len = 8, radix = 16) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split("");
  const value = [];
  let i = 0;
  radix = radix || chars.length;
  if (len) {
    for (i = 0; i < len; i++) value[i] = chars[0 | Math.random() * radix];
  } else {
    let r;
    value[8] = value[13] = value[18] = value[23] = "-";
    value[14] = "4";
    for (i = 0; i < 36; i++) {
      if (!value[i]) {
        r = 0 | Math.random() * 16;
        value[i] = chars[i === 19 ? r & 3 | 8 : r];
      }
    }
  }
  return value.join("");
}
function getEventDetail(event) {
  let detail;
  switch (ENV) {
    case Taro.ENV_TYPE.WEB:
      detail = {
        pageX: event.pageX,
        pageY: event.pageY,
        clientX: event.clientX,
        clientY: event.clientY,
        offsetX: event.offsetX,
        offsetY: event.offsetY,
        x: event.x,
        y: event.y
      };
      break;
    case Taro.ENV_TYPE.WEAPP:
      detail = {
        pageX: event.touches[0].pageX,
        pageY: event.touches[0].pageY,
        clientX: event.touches[0].clientX,
        clientY: event.touches[0].clientY,
        offsetX: event.target.offsetLeft,
        offsetY: event.target.offsetTop,
        x: event.target.x,
        y: event.target.y
      };
      break;
    case Taro.ENV_TYPE.ALIPAY:
      detail = {
        pageX: event.target.pageX,
        pageY: event.target.pageY,
        clientX: event.target.clientX,
        clientY: event.target.clientY,
        offsetX: event.target.offsetLeft,
        offsetY: event.target.offsetTop,
        x: event.target.x,
        y: event.target.y
      };
      break;
    case Taro.ENV_TYPE.SWAN:
      detail = {
        pageX: event.changedTouches[0].pageX,
        pageY: event.changedTouches[0].pageY,
        clientX: event.target.clientX,
        clientY: event.target.clientY,
        offsetX: event.target.offsetLeft,
        offsetY: event.target.offsetTop,
        x: event.detail.x,
        y: event.detail.y
      };
      break;
    default:
      detail = {
        pageX: 0,
        pageY: 0,
        clientX: 0,
        clientY: 0,
        offsetX: 0,
        offsetY: 0,
        x: 0,
        y: 0
      };
      console.warn("getEventDetail\u6682\u672A\u652F\u6301\u8BE5\u73AF\u5883");
      break;
  }
  return detail;
}
function isTest() {
  return process.env.NODE_ENV === "test";
}
var scrollTop = 0;
function handleTouchScroll(flag) {
  if (ENV !== Taro.ENV_TYPE.WEB) {
    return;
  }
  if (flag) {
    scrollTop = document.documentElement.scrollTop;
    document.body.classList.add("at-frozen");
    document.body.style.top = `${-scrollTop}px`;
  } else {
    document.body.style.top = "";
    document.body.classList.remove("at-frozen");
    document.documentElement.scrollTop = scrollTop;
  }
}
function pxTransform(size) {
  if (!size) return "";
  return Taro.pxTransform(size);
}
function objectToString(style) {
  if (style && typeof style === "object") {
    let styleStr = "";
    Object.keys(style).forEach((key) => {
      const lowerCaseKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      styleStr += `${lowerCaseKey}:${style[key]};`;
    });
    return styleStr;
  } else if (style && typeof style === "string") {
    return style;
  }
  return "";
}
function mergeStyle(style1, style2) {
  if (style1 && typeof style1 === "object" && style2 && typeof style2 === "object") {
    return Object.assign({}, style1, style2);
  }
  return objectToString(style1) + objectToString(style2);
}
function noop() {
}

// src/components/loading/index.tsx
function AtLoading({ color = "", size = 0 }) {
  const loadingSize = typeof size === "string" ? size : String(size);
  const sizeStyle = {
    width: size ? `${pxTransform(parseInt(loadingSize))}` : "",
    height: size ? `${pxTransform(parseInt(loadingSize))}` : ""
  };
  const colorStyle = {
    border: color ? `1px solid ${color}` : "",
    borderColor: color ? `${color} transparent transparent transparent` : ""
  };
  const ringStyle = Object.assign({}, colorStyle, sizeStyle);
  return /* @__PURE__ */ React7.createElement(View6, { className: "at-loading", style: sizeStyle }, /* @__PURE__ */ React7.createElement(View6, { className: "at-loading__ring", style: ringStyle }), /* @__PURE__ */ React7.createElement(View6, { className: "at-loading__ring", style: ringStyle }), /* @__PURE__ */ React7.createElement(View6, { className: "at-loading__ring", style: ringStyle }));
}
AtLoading.propTypes = {
  size: PropTypes4.oneOfType([PropTypes4.string, PropTypes4.number]),
  color: PropTypes4.oneOfType([PropTypes4.string, PropTypes4.number])
};
var loading_default = AtLoading;

// src/components/activity-indicator/index.tsx
function AtActivityIndicator({
  color = "",
  size = 0,
  mode = "normal",
  content = "",
  className = "",
  isOpened = true
}) {
  const rootClass = classNames6(
    "at-activity-indicator",
    {
      "at-activity-indicator--center": mode === "center",
      "at-activity-indicator--isopened": isOpened
    },
    className
  );
  return /* @__PURE__ */ React8.createElement(View7, { className: rootClass }, /* @__PURE__ */ React8.createElement(View7, { className: "at-activity-indicator__body" }, /* @__PURE__ */ React8.createElement(loading_default, { size, color })), content && /* @__PURE__ */ React8.createElement(Text, { className: "at-activity-indicator__content" }, content));
}
AtActivityIndicator.propTypes = {
  size: PropTypes5.number,
  mode: PropTypes5.string,
  color: PropTypes5.string,
  content: PropTypes5.string,
  className: PropTypes5.oneOfType([PropTypes5.array, PropTypes5.string]),
  isOpened: PropTypes5.bool
};
var activity_indicator_default = AtActivityIndicator;

// src/components/avatar/index.tsx
import classNames7 from "classnames";
import PropTypes6 from "prop-types";
import React9 from "react";
import { Image, Text as Text2, View as View8 } from "@tarojs/components";
import * as TaroComponents from "@tarojs/components";
import Taro2 from "@tarojs/taro";
var SIZE_CLASS = {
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
  const isWEAPP = Taro2.getEnv() === Taro2.ENV_TYPE.WEAPP;
  const rootClassName = ["at-avatar"];
  const iconSize = SIZE_CLASS[size || "normal"];
  const classObject = {
    [`at-avatar--${iconSize}`]: iconSize,
    "at-avatar--circle": circle
  };
  let letter = "";
  if (text) letter = text[0];
  let elem;
  if (openData && openData.type === "userAvatarUrl" && isWEAPP && Taro2.canIUse("open-data")) {
    const OpenData2 = TaroComponents.OpenData;
    elem = /* @__PURE__ */ React9.createElement(OpenData2, { type: openData.type });
  } else if (image) {
    elem = /* @__PURE__ */ React9.createElement(Image, { className: "at-avatar__img", src: image });
  } else {
    elem = /* @__PURE__ */ React9.createElement(Text2, { className: "at-avatar__text" }, letter);
  }
  return /* @__PURE__ */ React9.createElement(
    View8,
    {
      className: classNames7(rootClassName, classObject, className),
      style: customStyle
    },
    elem
  );
}
AtAvatar.propTypes = {
  size: PropTypes6.oneOf(["large", "normal", "small"]),
  circle: PropTypes6.bool,
  text: PropTypes6.string,
  image: PropTypes6.string,
  openData: PropTypes6.object,
  customStyle: PropTypes6.oneOfType([PropTypes6.object, PropTypes6.string]),
  className: PropTypes6.oneOfType([PropTypes6.array, PropTypes6.string])
};
var avatar_default = AtAvatar;

// src/components/badge/index.tsx
import classNames8 from "classnames";
import PropTypes7 from "prop-types";
import React10 from "react";
import { View as View9 } from "@tarojs/components";
function formatValue(value, maxValue) {
  if (value === "" || value === null || typeof value === "undefined") return "";
  const numValue = +value;
  if (Number.isNaN(numValue)) {
    return value;
  }
  return numValue > maxValue ? `${maxValue}+` : numValue;
}
function AtBadge({
  dot = false,
  value = "",
  maxValue = 99,
  customStyle = {},
  className = "",
  children
}) {
  const rootClassName = ["at-badge"];
  const val = formatValue(value, maxValue);
  return /* @__PURE__ */ React10.createElement(View9, { className: classNames8(rootClassName, className), style: customStyle }, children, dot ? /* @__PURE__ */ React10.createElement(View9, { className: "at-badge__dot" }) : val !== "" && /* @__PURE__ */ React10.createElement(View9, { className: "at-badge__num" }, val));
}
AtBadge.propTypes = {
  dot: PropTypes7.bool,
  value: PropTypes7.oneOfType([PropTypes7.string, PropTypes7.number]),
  maxValue: PropTypes7.number,
  customStyle: PropTypes7.oneOfType([PropTypes7.object, PropTypes7.string]),
  className: PropTypes7.oneOfType([PropTypes7.array, PropTypes7.string])
};

// src/components/button/index.tsx
import classNames9 from "classnames";
import PropTypes8 from "prop-types";
import React11 from "react";
import { Button, View as View10 } from "@tarojs/components";
import Taro3 from "@tarojs/taro";
var SIZE_CLASS2 = {
  normal: "normal",
  small: "small"
};
var TYPE_CLASS = {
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
  const isWEB = Taro3.getEnv() === Taro3.ENV_TYPE.WEB;
  const isWEAPP = Taro3.getEnv() === Taro3.ENV_TYPE.WEAPP;
  const isALIPAY = Taro3.getEnv() === Taro3.ENV_TYPE.ALIPAY;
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
    [`at-button--${SIZE_CLASS2[size]}`]: SIZE_CLASS2[size],
    "at-button--disabled": disabled,
    [`at-button--${buttonType}`]: buttonType ? TYPE_CLASS[buttonType] : false,
    "at-button--circle": circle,
    "at-button--full": full
  };
  const loadingColor = type === "primary" ? "#fff" : "";
  const loadingSize = size === "small" ? "30" : 0;
  let loadingComponent = null;
  if (loading) {
    loadingComponent = /* @__PURE__ */ React11.createElement(View10, { className: "at-button__icon" }, /* @__PURE__ */ React11.createElement(loading_default, { color: loadingColor, size: loadingSize }));
    rootClassName.push("at-button--icon");
  }
  const webButton = /* @__PURE__ */ React11.createElement(
    Button,
    {
      className: "at-button__wxbutton",
      lang,
      formType
    }
  );
  const button = /* @__PURE__ */ React11.createElement(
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
  return /* @__PURE__ */ React11.createElement(
    View10,
    {
      className: classNames9(rootClassName, classObject, className),
      style: customStyle,
      onClick: handleClick
    },
    isWEB && !disabled && webButton,
    isWEAPP && !disabled && button,
    isALIPAY && !disabled && button,
    loadingComponent,
    /* @__PURE__ */ React11.createElement(View10, { className: "at-button__text" }, children)
  );
}
AtButton.propTypes = {
  size: PropTypes8.oneOf(["normal", "small"]),
  type: PropTypes8.oneOf(["primary", "secondary", ""]),
  circle: PropTypes8.bool,
  full: PropTypes8.bool,
  loading: PropTypes8.bool,
  disabled: PropTypes8.bool,
  onClick: PropTypes8.func,
  customStyle: PropTypes8.oneOfType([PropTypes8.object, PropTypes8.string]),
  formType: PropTypes8.oneOf(["submit", "reset", ""]),
  openType: PropTypes8.oneOf([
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
  lang: PropTypes8.string,
  sessionFrom: PropTypes8.string,
  sendMessageTitle: PropTypes8.string,
  sendMessagePath: PropTypes8.string,
  sendMessageImg: PropTypes8.string,
  showMessageCard: PropTypes8.bool,
  appParameter: PropTypes8.string,
  onGetUserInfo: PropTypes8.func,
  onContact: PropTypes8.func,
  onGetPhoneNumber: PropTypes8.func,
  onError: PropTypes8.func,
  onOpenSetting: PropTypes8.func
};
var button_default = AtButton;

// src/components/card/index.tsx
import classNames10 from "classnames";
import PropTypes9 from "prop-types";
import React12 from "react";
import { Image as Image2, Text as Text3, View as View11 } from "@tarojs/components";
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
  const rootClass = classNames10(
    "at-card",
    {
      "at-card--full": isFull
    },
    className
  );
  const iconClass = classNames10({
    "at-icon": true,
    [`at-icon-${icon && icon.value}`]: icon && icon.value,
    "at-card__header-icon": true
  });
  const iconStyle = {
    color: icon && icon.color || "",
    fontSize: icon && `${icon.size}px` || ""
  };
  return /* @__PURE__ */ React12.createElement(View11, { onClick: handleClick, className: rootClass }, /* @__PURE__ */ React12.createElement(View11, { className: "at-card__header" }, thumb && /* @__PURE__ */ React12.createElement(View11, { className: "at-card__header-thumb" }, /* @__PURE__ */ React12.createElement(
    Image2,
    {
      className: "at-card__header-thumb-info",
      mode: "scaleToFill",
      src: thumb
    }
  )), renderIcon || "", !thumb && icon && icon.value && /* @__PURE__ */ React12.createElement(Text3, { className: iconClass, style: iconStyle }), /* @__PURE__ */ React12.createElement(Text3, { className: "at-card__header-title" }, title), extra && /* @__PURE__ */ React12.createElement(View11, { style: __spreadValues({}, extraStyle), className: "at-card__header-extra" }, extra)), /* @__PURE__ */ React12.createElement(View11, { className: "at-card__content" }, /* @__PURE__ */ React12.createElement(View11, { className: "at-card__content-info" }, children), note && /* @__PURE__ */ React12.createElement(View11, { className: "at-card__content-note" }, note)));
}
AtCard.propTypes = {
  note: PropTypes9.string,
  isFull: PropTypes9.bool,
  thumb: PropTypes9.string,
  title: PropTypes9.string,
  extra: PropTypes9.oneOfType([PropTypes9.string, PropTypes9.element]),
  icon: PropTypes9.object,
  onClick: PropTypes9.func,
  renderIcon: PropTypes9.oneOfType([PropTypes9.string, PropTypes9.element]),
  extraStyle: PropTypes9.object
  // 自定义extra样式
};

// src/components/checkbox/index.tsx
import classNames11 from "classnames";
import PropTypes10 from "prop-types";
import React13 from "react";
import { Text as Text4, View as View12 } from "@tarojs/components";
function AtCheckbox({
  customStyle = "",
  className = "",
  options = [],
  selectedList = [],
  onChange = noop
}) {
  const handleClick = (option) => {
    const { disabled, value } = option;
    if (disabled) return;
    const selectedSet = new Set(selectedList);
    if (!selectedSet.has(value)) {
      selectedSet.add(value);
    } else {
      selectedSet.delete(value);
    }
    onChange([...selectedSet], value);
  };
  const rootCls = classNames11("at-checkbox", className);
  return /* @__PURE__ */ React13.createElement(View12, { className: rootCls, style: customStyle }, options.map((option) => {
    const { value, disabled, label, desc } = option;
    const optionCls = classNames11("at-checkbox__option", {
      "at-checkbox__option--disabled": disabled,
      "at-checkbox__option--selected": selectedList.includes(value)
    });
    return /* @__PURE__ */ React13.createElement(
      View12,
      {
        className: optionCls,
        key: value,
        onClick: () => handleClick(option)
      },
      /* @__PURE__ */ React13.createElement(View12, { className: "at-checkbox__option-wrap" }, /* @__PURE__ */ React13.createElement(View12, { className: "at-checkbox__option-cnt" }, /* @__PURE__ */ React13.createElement(View12, { className: "at-checkbox__icon-cnt" }, /* @__PURE__ */ React13.createElement(Text4, { className: "at-icon at-icon-check" })), /* @__PURE__ */ React13.createElement(View12, { className: "at-checkbox__title" }, label)), desc && /* @__PURE__ */ React13.createElement(View12, { className: "at-checkbox__desc" }, desc))
    );
  }));
}
AtCheckbox.propTypes = {
  customStyle: PropTypes10.oneOfType([PropTypes10.object, PropTypes10.string]),
  className: PropTypes10.oneOfType([PropTypes10.array, PropTypes10.string]),
  options: PropTypes10.array,
  selectedList: PropTypes10.array,
  onChange: PropTypes10.func
};
var checkbox_default = AtCheckbox;

// src/components/drawer/index.tsx
import classNames14 from "classnames";
import PropTypes13 from "prop-types";
import React16, { useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "react";
import { View as View15 } from "@tarojs/components";

// src/components/list/index.tsx
import classNames12 from "classnames";
import PropTypes11 from "prop-types";
import React14 from "react";
import { View as View13 } from "@tarojs/components";
function AtList({
  hasBorder = true,
  className,
  children
}) {
  const rootClass = classNames12(
    "at-list",
    {
      "at-list--no-border": !hasBorder
    },
    className
  );
  return /* @__PURE__ */ React14.createElement(View13, { className: rootClass }, children);
}
AtList.propTypes = {
  hasBorder: PropTypes11.bool
};
var list_default = AtList;

// src/components/list/item/index.tsx
import classNames13 from "classnames";
import PropTypes12 from "prop-types";
import React15 from "react";
import { Image as Image3, Switch, Text as Text5, View as View14 } from "@tarojs/components";
function AtListItem({
  note = "",
  disabled = false,
  title = "",
  thumb = "",
  isSwitch = false,
  hasBorder = true,
  switchColor = "#6190E8",
  switchIsCheck = false,
  extraText = "",
  extraThumb = "",
  iconInfo = { value: "" },
  arrow,
  icon,
  className,
  onClick,
  onSwitchChange
}) {
  const handleClick = (event) => {
    if (typeof onClick === "function" && !disabled) {
      onClick(event);
    }
  };
  const handleSwitchClick = (e) => {
    e.stopPropagation();
  };
  const handleSwitchChange = (event) => {
    if (typeof onSwitchChange === "function" && !disabled) {
      onSwitchChange(event);
    }
  };
  const rootClass = classNames13(
    "at-list__item",
    {
      "at-list__item--thumb": thumb,
      "at-list__item--multiple": note,
      "at-list__item--disabled": disabled,
      "at-list__item--no-border": !hasBorder
    },
    className
  );
  const renderIcon = () => {
    if (icon) {
      return /* @__PURE__ */ React15.createElement(View14, { className: "item-icon" }, icon);
    } else if (iconInfo == null ? void 0 : iconInfo.value) {
      const iconClass = classNames13(
        iconInfo && iconInfo.prefixClass || "at-icon",
        {
          [`${iconInfo && iconInfo.prefixClass || "at-icon"}-${iconInfo && iconInfo.value}`]: iconInfo && iconInfo.value
        },
        iconInfo && iconInfo.className
      );
      return /* @__PURE__ */ React15.createElement(View14, { className: "at-list__item-icon item-icon" }, /* @__PURE__ */ React15.createElement(
        Text5,
        {
          className: iconClass,
          style: mergeStyle(
            {
              color: iconInfo.color || "",
              fontSize: `${iconInfo.size || 24}px`
            },
            iconInfo.customStyle || ""
          )
        }
      ));
    } else if (thumb) {
      return /* @__PURE__ */ React15.createElement(View14, { className: "at-list__item-thumb item-thumb" }, /* @__PURE__ */ React15.createElement(Image3, { className: "item-thumb__info", mode: "scaleToFill", src: thumb }));
    }
  };
  return /* @__PURE__ */ React15.createElement(View14, { className: rootClass, onClick: handleClick }, /* @__PURE__ */ React15.createElement(View14, { className: "at-list__item-container" }, renderIcon(), /* @__PURE__ */ React15.createElement(View14, { className: "at-list__item-content item-content" }, /* @__PURE__ */ React15.createElement(View14, { className: "item-content__info" }, /* @__PURE__ */ React15.createElement(View14, { className: "item-content__info-title" }, title), note && /* @__PURE__ */ React15.createElement(View14, { className: "item-content__info-note" }, note))), /* @__PURE__ */ React15.createElement(View14, { className: "at-list__item-extra item-extra" }, extraText && /* @__PURE__ */ React15.createElement(View14, { className: "item-extra__info" }, extraText), extraThumb && !extraText && /* @__PURE__ */ React15.createElement(View14, { className: "item-extra__image" }, /* @__PURE__ */ React15.createElement(
    Image3,
    {
      className: "item-extra__image-info",
      mode: "aspectFit",
      src: extraThumb
    }
  )), isSwitch && !extraThumb && !extraText && /* @__PURE__ */ React15.createElement(View14, { className: "item-extra__switch", onClick: handleSwitchClick }, /* @__PURE__ */ React15.createElement(
    Switch,
    {
      color: switchColor,
      disabled,
      checked: switchIsCheck,
      onChange: handleSwitchChange
    }
  )), arrow ? /* @__PURE__ */ React15.createElement(View14, { className: "item-extra__icon" }, /* @__PURE__ */ React15.createElement(
    Text5,
    {
      className: `at-icon item-extra__icon-arrow at-icon-chevron-${arrow}`
    }
  )) : null)));
}
AtListItem.propTypes = {
  note: PropTypes12.oneOfType([PropTypes12.string, PropTypes12.element]),
  disabled: PropTypes12.bool,
  title: PropTypes12.oneOfType([PropTypes12.string, PropTypes12.element]),
  thumb: PropTypes12.string,
  onClick: PropTypes12.func,
  isSwitch: PropTypes12.bool,
  hasBorder: PropTypes12.bool,
  switchColor: PropTypes12.string,
  switchIsCheck: PropTypes12.bool,
  extraText: PropTypes12.oneOfType([PropTypes12.string, PropTypes12.element]),
  extraThumb: PropTypes12.string,
  onSwitchChange: PropTypes12.func,
  arrow: PropTypes12.oneOf(["up", "down", "right"]),
  iconInfo: PropTypes12.shape({
    size: PropTypes12.number,
    value: PropTypes12.string,
    color: PropTypes12.string,
    prefixClass: PropTypes12.string,
    customStyle: PropTypes12.oneOfType([PropTypes12.object, PropTypes12.string]),
    className: PropTypes12.oneOfType([PropTypes12.array, PropTypes12.string])
  })
};
var item_default2 = AtListItem;

// src/components/drawer/index.tsx
function AtDrawer({
  show = false,
  mask = true,
  width = "",
  right = false,
  items = [],
  className,
  children,
  onItemClick,
  onClose
}) {
  const [animShow, setAnimShow] = useState2(false);
  const [_show, setShow] = useState2(show);
  const showStateRef = useRef2(show);
  const isMountRef = useRef2(true);
  const hideTimerRef = useRef2();
  const showTimerRef = useRef2();
  const onHide = () => {
    setShow(false);
    onClose && onClose();
  };
  const animHide = () => {
    setAnimShow(false);
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = setTimeout(() => {
      onHide();
    }, 300);
  };
  const runAnimShow = () => {
    setShow(true);
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
    }
    showTimerRef.current = setTimeout(() => {
      setAnimShow(true);
    }, 200);
  };
  useEffect2(() => {
    showStateRef.current = _show;
  }, [_show]);
  useEffect2(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      if (show) {
        runAnimShow();
      }
      return;
    }
    if (show !== showStateRef.current) {
      show ? runAnimShow() : animHide();
    }
  }, [show]);
  useEffect2(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      if (showTimerRef.current) {
        clearTimeout(showTimerRef.current);
      }
    };
  }, []);
  const onItemClickHandler = (index) => {
    onItemClick && onItemClick(index);
    animHide();
  };
  const onMaskClick = () => {
    animHide();
  };
  const onMaskTouchMove = (e) => {
    e.stopPropagation();
  };
  const maskStyle = {
    display: mask ? "block" : "none",
    opacity: animShow ? 1 : 0
  };
  const listStyle = {
    width,
    transition: animShow ? "all 225ms cubic-bezier(0, 0, 0.2, 1)" : "all 195ms cubic-bezier(0.4, 0, 0.6, 1)"
  };
  const classObject = {
    "at-drawer--show": animShow,
    "at-drawer--right": right,
    "at-drawer--left": !right
  };
  return _show ? /* @__PURE__ */ React16.createElement(View15, { className: classNames14(["at-drawer"], classObject, className) }, /* @__PURE__ */ React16.createElement(
    View15,
    {
      className: "at-drawer__mask",
      style: maskStyle,
      onClick: onMaskClick,
      onTouchMove: onMaskTouchMove,
      catchMove: true
    }
  ), /* @__PURE__ */ React16.createElement(View15, { className: "at-drawer__content", style: listStyle }, !!items && items.length ? /* @__PURE__ */ React16.createElement(list_default, null, items.map((name, index) => /* @__PURE__ */ React16.createElement(
    item_default2,
    {
      key: `${name}-${index}`,
      "data-index": index,
      onClick: () => onItemClickHandler(index),
      title: name,
      arrow: "right"
    }
  ))) : children)) : /* @__PURE__ */ React16.createElement(View15, null);
}
AtDrawer.propTypes = {
  show: PropTypes13.bool,
  mask: PropTypes13.bool,
  width: PropTypes13.string,
  items: PropTypes13.arrayOf(PropTypes13.string),
  onItemClick: PropTypes13.func,
  onClose: PropTypes13.func
};
var drawer_default = AtDrawer;

// src/components/float-layout/index.tsx
import classNames15 from "classnames";
import PropTypes14 from "prop-types";
import React17, { useEffect as useEffect3, useRef as useRef3, useState as useState3 } from "react";
import { ScrollView, Text as Text6, View as View16 } from "@tarojs/components";
function AtFloatLayout({
  title = "",
  isOpened = false,
  scrollY = true,
  scrollX = false,
  scrollWithAnimation = false,
  scrollTop: scrollTop2,
  scrollLeft,
  upperThreshold,
  lowerThreshold,
  closeOnClickOverlay = true,
  position = "bottom",
  className,
  children,
  onClose,
  onScroll,
  onScrollToLower,
  onScrollToUpper
}) {
  const [_isOpened, setIsOpened] = useState3(isOpened);
  const prevIsOpenedPropRef = useRef3(isOpened);
  useEffect3(() => {
    if (prevIsOpenedPropRef.current !== isOpened) {
      handleTouchScroll(isOpened);
      prevIsOpenedPropRef.current = isOpened;
    }
    setIsOpened((prev) => isOpened !== prev ? isOpened : prev);
  }, [isOpened]);
  const handleClose = (e) => {
    if (typeof onClose === "function") {
      onClose(e);
    }
  };
  const close = (e) => {
    setIsOpened(false);
    handleClose(e);
  };
  const handleOverlayClick = (e) => {
    if (closeOnClickOverlay) {
      close(e);
    }
  };
  const handleTouchMove = (e) => {
    e.stopPropagation();
  };
  const rootClass = classNames15(
    "at-float-layout",
    {
      "at-float-layout--active": _isOpened,
      "at-float-layout--top": position === "top"
    },
    className
  );
  return /* @__PURE__ */ React17.createElement(View16, { className: rootClass, onTouchMove: handleTouchMove }, /* @__PURE__ */ React17.createElement(View16, { onClick: handleOverlayClick, className: "at-float-layout__overlay" }), /* @__PURE__ */ React17.createElement(View16, { className: "at-float-layout__container layout" }, title ? /* @__PURE__ */ React17.createElement(View16, { className: "layout-header" }, /* @__PURE__ */ React17.createElement(Text6, { className: "layout-header__title" }, title), /* @__PURE__ */ React17.createElement(View16, { className: "layout-header__btn-close", onClick: close })) : null, /* @__PURE__ */ React17.createElement(View16, { className: "layout-body" }, /* @__PURE__ */ React17.createElement(
    ScrollView,
    {
      scrollY,
      scrollX,
      scrollTop: scrollTop2,
      scrollLeft,
      upperThreshold,
      lowerThreshold,
      scrollWithAnimation,
      onScroll,
      onScrollToLower,
      onScrollToUpper,
      className: "layout-body__content"
    },
    children
  ))));
}
AtFloatLayout.propTypes = {
  title: PropTypes14.string,
  isOpened: PropTypes14.bool,
  scrollY: PropTypes14.bool,
  scrollX: PropTypes14.bool,
  scrollTop: PropTypes14.number,
  scrollLeft: PropTypes14.number,
  upperThreshold: PropTypes14.number,
  lowerThreshold: PropTypes14.number,
  scrollWithAnimation: PropTypes14.bool,
  closeOnClickOverlay: PropTypes14.bool,
  position: PropTypes14.oneOf(["top", "bottom"]),
  onClose: PropTypes14.func,
  onScroll: PropTypes14.func,
  onScrollToLower: PropTypes14.func,
  onScrollToUpper: PropTypes14.func
};
var float_layout_default = AtFloatLayout;

// src/components/form/index.tsx
import classNames16 from "classnames";
import PropTypes15 from "prop-types";
import React18 from "react";
import { Form } from "@tarojs/components";
function AtForm({
  customStyle = "",
  className = "",
  reportSubmit = false,
  onSubmit,
  onReset,
  children
}) {
  const handleSubmit = (event) => {
    onSubmit && onSubmit(event);
  };
  const handleReset = (event) => {
    onReset && onReset(event);
  };
  const rootCls = classNames16("at-form", className);
  return /* @__PURE__ */ React18.createElement(
    Form,
    {
      className: rootCls,
      style: customStyle,
      onSubmit: handleSubmit,
      reportSubmit,
      onReset: handleReset
    },
    children
  );
}
AtForm.propTypes = {
  customStyle: PropTypes15.oneOfType([PropTypes15.object, PropTypes15.string]),
  className: PropTypes15.oneOfType([PropTypes15.array, PropTypes15.string]),
  reportSubmit: PropTypes15.bool,
  onSubmit: PropTypes15.func,
  onReset: PropTypes15.func
};
var form_default = AtForm;

// src/components/grid/index.tsx
import classNames17 from "classnames";
import _chunk from "lodash/chunk";
import PropTypes16 from "prop-types";
import React19 from "react";
import { Image as Image4, Text as Text7, View as View17 } from "@tarojs/components";
function AtGrid({
  data = [],
  mode = "square",
  columnNum = 3,
  hasBorder = true,
  className,
  onClick
}) {
  const handleClick = (item, index, row, event) => {
    if (typeof onClick === "function") {
      const clickIndex = row * columnNum + index;
      onClick(item, clickIndex, event);
    }
  };
  if (Array.isArray(data) && data.length === 0) {
    return null;
  }
  const gridGroup = _chunk(data, columnNum);
  const bodyClass = classNames17(
    ["at-grid__flex-item", "at-grid-item", `at-grid-item--${mode}`],
    {
      "at-grid-item--no-border": !hasBorder
    }
  );
  return /* @__PURE__ */ React19.createElement(View17, { className: classNames17("at-grid", className) }, gridGroup.map((item, i) => /* @__PURE__ */ React19.createElement(View17, { className: "at-grid__flex", key: `at-grid-group-${i}` }, item.map((childItem, index) => /* @__PURE__ */ React19.createElement(
    View17,
    {
      key: `at-grid-item-${index}`,
      className: classNames17(bodyClass, {
        "at-grid-item--last": index === columnNum - 1
      }),
      onClick: (event) => handleClick(childItem, index, i, event),
      style: {
        flex: `0 0 ${100 / columnNum}%`
      }
    },
    /* @__PURE__ */ React19.createElement(View17, { className: "at-grid-item__content" }, /* @__PURE__ */ React19.createElement(View17, { className: "at-grid-item__content-inner" }, /* @__PURE__ */ React19.createElement(View17, { className: "content-inner__icon" }, childItem.image && /* @__PURE__ */ React19.createElement(
      Image4,
      {
        className: "content-inner__img",
        src: childItem.image,
        mode: "scaleToFill"
      }
    ), childItem.iconInfo && !childItem.image && /* @__PURE__ */ React19.createElement(
      Text7,
      {
        className: classNames17(
          childItem.iconInfo.prefixClass || "at-icon",
          {
            [`${childItem.iconInfo.prefixClass || "at-icon"}-${childItem.iconInfo.value}`]: childItem.iconInfo.value
          },
          childItem.iconInfo.className
        ),
        style: mergeStyle(
          {
            color: childItem.iconInfo.color,
            fontSize: `${childItem.iconInfo.size || 24}px`
          },
          // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
          childItem.iconInfo.customStyle
        )
      }
    )), /* @__PURE__ */ React19.createElement(Text7, { className: "content-inner__text" }, childItem.value)))
  )))));
}
AtGrid.propTypes = {
  mode: PropTypes16.string,
  onClick: PropTypes16.func,
  hasBorder: PropTypes16.bool,
  columnNum: PropTypes16.number,
  data: PropTypes16.arrayOf(
    PropTypes16.shape({
      image: PropTypes16.string,
      value: PropTypes16.string,
      iconInfo: PropTypes16.shape({
        size: PropTypes16.number,
        value: PropTypes16.string,
        color: PropTypes16.string,
        prefixClass: PropTypes16.string,
        customStyle: PropTypes16.oneOfType([PropTypes16.object, PropTypes16.string]),
        className: PropTypes16.oneOfType([PropTypes16.array, PropTypes16.string])
      })
    })
  )
};
var grid_default = AtGrid;

// src/components/icon/index.tsx
import classNames18 from "classnames";
import PropTypes17 from "prop-types";
import React20 from "react";
import { Text as Text8 } from "@tarojs/components";
function AtIcon({
  customStyle = {},
  className = "",
  prefixClass = "at-icon",
  value = "",
  color = "",
  size = 24,
  onClick
}) {
  function handleClick(event) {
    onClick && onClick(event);
  }
  const rootStyle = {
    fontSize: `${pxTransform(parseInt(String(size)) * 2)}`,
    color
  };
  const iconName = value ? `${prefixClass}-${value}` : "";
  return /* @__PURE__ */ React20.createElement(
    Text8,
    {
      className: classNames18(prefixClass, iconName, className),
      style: mergeStyle(rootStyle, customStyle),
      onClick: handleClick
    }
  );
}
AtIcon.propTypes = {
  customStyle: PropTypes17.oneOfType([PropTypes17.object, PropTypes17.string]),
  className: PropTypes17.oneOfType([PropTypes17.array, PropTypes17.string]),
  prefixClass: PropTypes17.string,
  value: PropTypes17.string,
  color: PropTypes17.string,
  size: PropTypes17.oneOfType([PropTypes17.string, PropTypes17.number]),
  onClick: PropTypes17.func
};

// src/components/input/index.tsx
import classNames19 from "classnames";
import PropTypes18 from "prop-types";
import React21, { useRef as useRef4 } from "react";
import { Input, Label, Text as Text9, View as View18 } from "@tarojs/components";
function getInputProps(props) {
  const actualProps = {
    type: props.type,
    maxLength: props.maxLength || props.maxlength,
    disabled: props.disabled,
    password: false
  };
  switch (actualProps.type) {
    case "phone":
      actualProps.type = "number";
      actualProps.maxLength = 11;
      break;
    case "password":
      actualProps.type = "text";
      actualProps.password = true;
      break;
    default:
      break;
  }
  if (!props.disabled && !props.editable) {
    actualProps.disabled = true;
  }
  return actualProps;
}
function AtInput(props) {
  var _a, _b, _c, _d, _e;
  const {
    className = "",
    customStyle = "",
    value = "",
    name = "",
    placeholder = "",
    placeholderStyle = "",
    placeholderClass = "",
    title = "",
    cursorSpacing = 50,
    confirmType = "done",
    selectionStart = -1,
    selectionEnd = -1,
    adjustPosition = true,
    editable = true,
    border = true,
    error = false,
    clear = false,
    autoFocus = false,
    focus = false,
    required = false,
    cursor,
    onChange = noop,
    onFocus,
    onBlur,
    onConfirm,
    onErrorClick,
    onClick,
    onKeyboardHeightChange,
    children
  } = props;
  const inputClearing = useRef4(false);
  const handleInput = (event) => onChange == null ? void 0 : onChange(event.detail.value, event);
  const handleFocus = (event) => {
    if (typeof onFocus === "function") {
      onFocus(event.detail.value, event);
    }
  };
  const handleBlur = (event) => {
    if (typeof onBlur === "function") {
      onBlur(event.detail.value, event);
    }
    if (event.type === "blur" && !inputClearing.current) {
      onChange == null ? void 0 : onChange(event.detail.value, event);
    }
    inputClearing.current = false;
  };
  const handleConfirm = (event) => {
    if (typeof onConfirm === "function") {
      onConfirm(event.detail.value, event);
    }
  };
  const handleClick = (event) => {
    if (!editable && typeof onClick === "function") {
      onClick(event);
    }
  };
  const handleClearValue = (event) => {
    inputClearing.current = true;
    onChange == null ? void 0 : onChange("", event);
  };
  const handleKeyboardHeightChange = (event) => {
    if (typeof onKeyboardHeightChange === "function") {
      onKeyboardHeightChange(event);
    }
  };
  const handleErrorClick = (event) => {
    if (typeof onErrorClick === "function") {
      onErrorClick(event);
    }
  };
  const {
    type: inputType,
    maxLength: inputMaxLength,
    disabled: inputDisabled,
    password
  } = getInputProps(__spreadProps(__spreadValues({}, props), {
    type: (_a = props.type) != null ? _a : "text",
    maxlength: (_b = props.maxlength) != null ? _b : 140,
    maxLength: (_c = props.maxLength) != null ? _c : 140,
    disabled: (_d = props.disabled) != null ? _d : false,
    editable: (_e = props.editable) != null ? _e : true
  }));
  const rootCls = classNames19(
    "at-input",
    {
      "at-input--without-border": !border
    },
    className
  );
  const containerCls = classNames19("at-input__container", {
    "at-input--error": error,
    "at-input--disabled": inputDisabled
  });
  const overlayCls = classNames19("at-input__overlay", {
    "at-input__overlay--hidden": !inputDisabled
  });
  const placeholderCls = classNames19("placeholder", placeholderClass);
  return /* @__PURE__ */ React21.createElement(View18, { className: rootCls, style: customStyle }, /* @__PURE__ */ React21.createElement(View18, { className: containerCls }, /* @__PURE__ */ React21.createElement(View18, { className: overlayCls, onClick: handleClick }), title && /* @__PURE__ */ React21.createElement(
    Label,
    {
      className: `at-input__title ${required && "at-input__title--required"}`,
      for: name
    },
    title
  ), /* @__PURE__ */ React21.createElement(
    Input,
    {
      className: "at-input__input",
      id: name,
      name,
      type: inputType,
      disabled: inputDisabled,
      password,
      placeholderStyle,
      placeholderClass: placeholderCls,
      placeholder,
      cursorSpacing,
      maxlength: inputMaxLength,
      autoFocus,
      focus,
      value,
      confirmType,
      cursor,
      selectionStart,
      selectionEnd,
      adjustPosition,
      onInput: handleInput,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onConfirm: handleConfirm,
      onKeyboardHeightChange: handleKeyboardHeightChange
    }
  ), clear && value && /* @__PURE__ */ React21.createElement(View18, { className: "at-input__icon", onTouchEnd: handleClearValue }, /* @__PURE__ */ React21.createElement(Text9, { className: "at-icon at-icon-close-circle at-input__icon-close" })), error && /* @__PURE__ */ React21.createElement(View18, { className: "at-input__icon", onTouchStart: handleErrorClick }, /* @__PURE__ */ React21.createElement(Text9, { className: "at-icon at-icon-alert-circle at-input__icon-alert" })), /* @__PURE__ */ React21.createElement(View18, { className: "at-input__children" }, children)));
}
AtInput.propTypes = {
  className: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.array]),
  customStyle: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.object]),
  value: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  name: PropTypes18.string,
  placeholder: PropTypes18.string,
  placeholderStyle: PropTypes18.string,
  placeholderClass: PropTypes18.string,
  title: PropTypes18.string,
  confirmType: PropTypes18.string,
  cursor: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  selectionStart: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  selectionEnd: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  adjustPosition: PropTypes18.bool,
  cursorSpacing: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  maxlength: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  maxLength: PropTypes18.oneOfType([PropTypes18.string, PropTypes18.number]),
  type: PropTypes18.string,
  disabled: PropTypes18.bool,
  border: PropTypes18.bool,
  editable: PropTypes18.bool,
  error: PropTypes18.bool,
  clear: PropTypes18.bool,
  autoFocus: PropTypes18.bool,
  focus: PropTypes18.bool,
  onChange: PropTypes18.func,
  onFocus: PropTypes18.func,
  onBlur: PropTypes18.func,
  onConfirm: PropTypes18.func,
  onErrorClick: PropTypes18.func,
  onClick: PropTypes18.func,
  required: PropTypes18.bool
};
var input_default = AtInput;

// src/components/input-number/index.tsx
import classNames20 from "classnames";
import _toString from "lodash/toString";
import PropTypes19 from "prop-types";
import React22 from "react";
import { Input as Input2, Text as Text10, View as View19 } from "@tarojs/components";
function addNum(num1, num2) {
  let sq1, sq2;
  try {
    sq1 = _toString(num1).split(".")[1].length;
  } catch (e) {
    sq1 = 0;
  }
  try {
    sq2 = _toString(num2).split(".")[1].length;
  } catch (e) {
    sq2 = 0;
  }
  const m = Math.pow(10, Math.max(sq1, sq2));
  return (Math.round(num1 * m) + Math.round(num2 * m)) / m;
}
function parseValue(num) {
  if (num === "") return "0";
  const numStr = _toString(num);
  if (numStr.indexOf("0") === 0 && numStr.indexOf(".") === -1) {
    return _toString(parseFloat(num));
  }
  return _toString(num);
}
function AtInputNumber({
  customStyle = {},
  className = "",
  disabled = false,
  disabledInput = false,
  changeOnBlur = false,
  type = "number",
  width = 0,
  min = 0,
  max = 100,
  step = 1,
  size = "normal",
  value,
  onChange = noop,
  onBlur,
  onErrorInput
}) {
  const handleError = (errorValue) => {
    if (!onErrorInput) {
      return;
    }
    onErrorInput(errorValue);
  };
  const handleValue = (val) => {
    let resultValue = val === "" ? min : val;
    if (Number(resultValue) > max) {
      resultValue = max;
      handleError({
        type: "OVER",
        errorValue: resultValue
      });
    }
    if (Number(resultValue) < min) {
      resultValue = min;
      handleError({
        type: "LOW",
        errorValue: resultValue
      });
    }
    if (resultValue && !Number(resultValue)) {
      resultValue = parseFloat(String(resultValue)) || min;
      handleError({
        type: "OVER",
        errorValue: resultValue
      });
    }
    resultValue = parseValue(String(resultValue));
    return resultValue;
  };
  const handleClick = (clickType, e) => {
    const lowThanMin = clickType === "minus" && Number(value) <= min;
    const overThanMax = clickType === "plus" && Number(value) >= max;
    if (lowThanMin || overThanMax || disabled) {
      const deltaValue2 = clickType === "minus" ? -step : step;
      const errorValue = addNum(Number(value), deltaValue2);
      if (disabled) {
        handleError({
          type: "DISABLED",
          errorValue
        });
      } else {
        handleError({
          type: lowThanMin ? "LOW" : "OVER",
          errorValue
        });
      }
      return;
    }
    const deltaValue = clickType === "minus" ? -step : step;
    let newValue = addNum(Number(value), deltaValue);
    newValue = Number(handleValue(newValue));
    onChange(newValue, e);
  };
  const handleInput = (e) => {
    const { value: inputVal } = e.target;
    if (disabled) return "";
    const newValue = handleValue(inputVal);
    if (!changeOnBlur) {
      onChange(Number(newValue), e);
    }
    return newValue;
  };
  const handleBlur = (event) => {
    if (changeOnBlur && !disabled) {
      const target = event.target;
      const detail = event.detail;
      let raw = null;
      if (target && typeof target.value !== "undefined") {
        raw = target.value;
      } else if (detail && typeof detail.value !== "undefined") {
        raw = detail.value;
      }
      if (raw !== null) {
        const newValue = handleValue(raw);
        onChange(Number(newValue), event);
      }
    }
    onBlur && onBlur(event);
  };
  const inputStyle = {
    width: width ? `${pxTransform(width)}` : ""
  };
  const inputValue = typeof value !== "undefined" ? Number(handleValue(value)) : null;
  const rootCls = classNames20(
    "at-input-number",
    {
      "at-input-number--lg": size === "large"
    },
    className
  );
  const minusBtnCls = classNames20("at-input-number__btn", {
    "at-input-number--disabled": inputValue !== null && inputValue <= min || disabled
  });
  const plusBtnCls = classNames20("at-input-number__btn", {
    "at-input-number--disabled": inputValue !== null && inputValue >= max || disabled
  });
  return /* @__PURE__ */ React22.createElement(View19, { className: rootCls, style: customStyle }, /* @__PURE__ */ React22.createElement(
    View19,
    {
      className: minusBtnCls,
      onClick: (e) => handleClick("minus", e)
    },
    /* @__PURE__ */ React22.createElement(Text10, { className: "at-icon at-icon-subtract at-input-number__btn-subtract" })
  ), /* @__PURE__ */ React22.createElement(
    Input2,
    {
      className: "at-input-number__input",
      style: inputStyle,
      type,
      value: inputValue !== null ? String(inputValue) : "",
      disabled: disabledInput || disabled,
      onInput: handleInput,
      onBlur: handleBlur
    }
  ), /* @__PURE__ */ React22.createElement(
    View19,
    {
      className: plusBtnCls,
      onClick: (e) => handleClick("plus", e)
    },
    /* @__PURE__ */ React22.createElement(Text10, { className: "at-icon at-icon-add at-input-number__btn-add" })
  ));
}
AtInputNumber.propTypes = {
  customStyle: PropTypes19.oneOfType([PropTypes19.object, PropTypes19.string]),
  className: PropTypes19.oneOfType([PropTypes19.array, PropTypes19.string]),
  value: PropTypes19.oneOfType([PropTypes19.number, PropTypes19.string]),
  type: PropTypes19.oneOf(["number", "digit"]),
  disabled: PropTypes19.bool,
  width: PropTypes19.number,
  min: PropTypes19.number,
  max: PropTypes19.number,
  step: PropTypes19.number,
  size: PropTypes19.oneOf(["normal", "large"]),
  disabledInput: PropTypes19.bool,
  changeOnBlur: PropTypes19.bool,
  onChange: PropTypes19.func,
  onBlur: PropTypes19.func,
  onErrorInput: PropTypes19.func
};
var input_number_default = AtInputNumber;

// src/components/modal/index.tsx
import classNames24 from "classnames";
import PropTypes21 from "prop-types";
import React26, { useEffect as useEffect4, useRef as useRef5, useState as useState4 } from "react";
import { Button as Button2, Text as Text11, View as View22 } from "@tarojs/components";
import Taro4 from "@tarojs/taro";

// src/components/modal/action/index.tsx
import classNames21 from "classnames";
import PropTypes20 from "prop-types";
import React23 from "react";
import { View as View20 } from "@tarojs/components";
function AtModalAction({
  isSimple = false,
  className,
  children
}) {
  const rootClass = classNames21(
    "at-modal__footer",
    {
      "at-modal__footer--simple": isSimple
    },
    className
  );
  return /* @__PURE__ */ React23.createElement(View20, { className: rootClass }, /* @__PURE__ */ React23.createElement(View20, { className: "at-modal__action" }, children));
}
AtModalAction.propTypes = {
  isSimple: PropTypes20.bool
};
var action_default = AtModalAction;

// src/components/modal/content/index.tsx
import classNames22 from "classnames";
import React24 from "react";
import { ScrollView as ScrollView2 } from "@tarojs/components";
function AtModalContent({
  className,
  children
}) {
  const rootClass = classNames22("at-modal__content", className);
  return /* @__PURE__ */ React24.createElement(ScrollView2, { scrollY: true, className: rootClass }, children);
}
var content_default = AtModalContent;

// src/components/modal/header/index.tsx
import classNames23 from "classnames";
import React25 from "react";
import { View as View21 } from "@tarojs/components";
function AtModalHeader({
  className,
  children
}) {
  const rootClass = classNames23("at-modal__header", className);
  return /* @__PURE__ */ React25.createElement(View21, { className: rootClass }, children);
}
var header_default2 = AtModalHeader;

// src/components/modal/index.tsx
function AtModal({
  isOpened = false,
  closeOnClickOverlay = true,
  title,
  content,
  cancelText,
  confirmText,
  className,
  children,
  onClose,
  onCancel,
  onConfirm
}) {
  const [_isOpened, setIsOpened] = useState4(isOpened);
  const prevIsOpenedPropRef = useRef5(isOpened);
  const isWEB = Taro4.getEnv() === Taro4.ENV_TYPE.WEB;
  useEffect4(() => {
    if (prevIsOpenedPropRef.current !== isOpened) {
      handleTouchScroll(isOpened);
      prevIsOpenedPropRef.current = isOpened;
    }
    setIsOpened((prev) => isOpened !== prev ? isOpened : prev);
  }, [isOpened]);
  const handleClose = (event) => {
    if (typeof onClose === "function") {
      onClose(event);
    }
  };
  const handleClickOverlay = () => {
    if (closeOnClickOverlay) {
      setIsOpened(false);
      handleClose();
    }
  };
  const handleCancel = (event) => {
    if (typeof onCancel === "function") {
      onCancel(event);
    }
  };
  const handleConfirm = (event) => {
    if (typeof onConfirm === "function") {
      onConfirm(event);
    }
  };
  const handleTouchMove = (e) => {
    e.stopPropagation();
  };
  const rootClass = classNames24(
    "at-modal",
    {
      "at-modal--active": _isOpened
    },
    className
  );
  if (title || content) {
    const isRenderAction = cancelText || confirmText;
    return /* @__PURE__ */ React26.createElement(View22, { className: rootClass }, /* @__PURE__ */ React26.createElement(View22, { onClick: handleClickOverlay, className: "at-modal__overlay" }), /* @__PURE__ */ React26.createElement(View22, { className: "at-modal__container" }, title && /* @__PURE__ */ React26.createElement(header_default2, null, /* @__PURE__ */ React26.createElement(Text11, null, title)), content && /* @__PURE__ */ React26.createElement(content_default, null, /* @__PURE__ */ React26.createElement(View22, { className: "content-simple" }, isWEB ? /* @__PURE__ */ React26.createElement(
      Text11,
      {
        dangerouslySetInnerHTML: {
          __html: content.replace(/\\n/g, "<br/>")
        }
      }
    ) : /* @__PURE__ */ React26.createElement(Text11, null, content))), isRenderAction && /* @__PURE__ */ React26.createElement(action_default, { isSimple: true }, cancelText && /* @__PURE__ */ React26.createElement(Button2, { onClick: handleCancel }, cancelText), confirmText && /* @__PURE__ */ React26.createElement(Button2, { onClick: handleConfirm }, confirmText))));
  }
  return /* @__PURE__ */ React26.createElement(View22, { onTouchMove: handleTouchMove, className: rootClass }, /* @__PURE__ */ React26.createElement(View22, { className: "at-modal__overlay", onClick: handleClickOverlay }), /* @__PURE__ */ React26.createElement(View22, { className: "at-modal__container" }, children));
}
AtModal.propTypes = {
  title: PropTypes21.string,
  isOpened: PropTypes21.bool,
  onCancel: PropTypes21.func,
  onConfirm: PropTypes21.func,
  onClose: PropTypes21.func,
  content: PropTypes21.string,
  closeOnClickOverlay: PropTypes21.bool,
  cancelText: PropTypes21.string,
  confirmText: PropTypes21.string
};
var modal_default = AtModal;

// src/components/nav-bar/index.tsx
import classNames25 from "classnames";
import PropTypes22 from "prop-types";
import React27 from "react";
import { Text as Text12, View as View23 } from "@tarojs/components";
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
  const leftIconClass = classNames25(
    leftIconInfo.prefixClass,
    {
      [`${leftIconInfo.prefixClass}-${leftIconInfo.value}`]: leftIconInfo.value
    },
    leftIconInfo.className
  );
  const rightFirstIconInfo = rightFirstIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), rightFirstIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: rightFirstIconType });
  const rightFirstIconClass = classNames25(
    rightFirstIconInfo.prefixClass,
    {
      [`${rightFirstIconInfo.prefixClass}-${rightFirstIconInfo.value}`]: rightFirstIconInfo.value
    },
    rightFirstIconInfo.className
  );
  const rightSecondIconInfo = rightSecondIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), rightSecondIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: rightSecondIconType });
  const rightSecondIconClass = classNames25(
    rightSecondIconInfo.prefixClass,
    {
      [`${rightSecondIconInfo.prefixClass}-${rightSecondIconInfo.value}`]: rightSecondIconInfo.value
    },
    rightSecondIconInfo.className
  );
  return /* @__PURE__ */ React27.createElement(
    View23,
    {
      className: classNames25(
        {
          "at-nav-bar": true,
          "at-nav-bar--fixed": fixed,
          "at-nav-bar--no-border": !border
        },
        className
      ),
      style: customStyle
    },
    /* @__PURE__ */ React27.createElement(
      View23,
      {
        className: "at-nav-bar__left-view",
        onClick: handleClickLeftView,
        style: linkStyle
      },
      leftIconType && /* @__PURE__ */ React27.createElement(
        Text12,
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
      /* @__PURE__ */ React27.createElement(Text12, { className: "at-nav-bar__text" }, leftText)
    ),
    /* @__PURE__ */ React27.createElement(View23, { className: "at-nav-bar__title", onClick: handleClickTitle }, title || children),
    /* @__PURE__ */ React27.createElement(View23, { className: "at-nav-bar__right-view" }, /* @__PURE__ */ React27.createElement(
      View23,
      {
        className: classNames25({
          "at-nav-bar__container": true,
          "at-nav-bar__container--hide": !rightSecondIconType
        }),
        style: linkStyle,
        onClick: handleClickNd
      },
      rightSecondIconType && /* @__PURE__ */ React27.createElement(
        Text12,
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
    ), /* @__PURE__ */ React27.createElement(
      View23,
      {
        className: classNames25({
          "at-nav-bar__container": true,
          "at-nav-bar__container--hide": !rightFirstIconType
        }),
        style: linkStyle,
        onClick: handleClickSt
      },
      rightFirstIconType && /* @__PURE__ */ React27.createElement(
        Text12,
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
  customStyle: PropTypes22.oneOfType([PropTypes22.object, PropTypes22.string]),
  className: PropTypes22.oneOfType([PropTypes22.array, PropTypes22.string]),
  fixed: PropTypes22.bool,
  border: PropTypes22.bool,
  color: PropTypes22.string,
  leftIconType: PropTypes22.oneOfType([PropTypes22.string, PropTypes22.object]),
  leftText: PropTypes22.string,
  title: PropTypes22.string,
  rightFirstIconType: PropTypes22.oneOfType([PropTypes22.string, PropTypes22.object]),
  rightSecondIconType: PropTypes22.oneOfType([
    PropTypes22.string,
    PropTypes22.object
  ]),
  onClickLeftIcon: PropTypes22.func,
  onClickRgIconSt: PropTypes22.func,
  onClickRgIconNd: PropTypes22.func,
  onClickTitle: PropTypes22.func
};
var nav_bar_default = AtNavBar;

// src/components/noticebar/index.tsx
import classNames26 from "classnames";
import PropTypes23 from "prop-types";
import React28, { useCallback, useEffect as useEffect5, useRef as useRef6, useState as useState5 } from "react";
import { Text as Text13, View as View24 } from "@tarojs/components";
import Taro5 from "@tarojs/taro";

// src/hooks/useComponentLocale.ts
import { useContext as useContext2 } from "react";

// src/components/config-provider/context.ts
import { createContext, useContext } from "react";

// src/locale/zh_CN.ts
var zhCN = {
  locale: "zh-CN",
  LoadMore: {
    loadingText: "\u52A0\u8F7D\u4E2D",
    moreText: "\u67E5\u770B\u66F4\u591A",
    noMoreText: "\u6CA1\u6709\u66F4\u591A"
  },
  SearchBar: {
    placeholder: "\u641C\u7D22",
    actionName: "\u641C\u7D22"
  },
  NoticeBar: {
    moreText: "\u67E5\u770B\u8BE6\u60C5"
  },
  Countdown: {
    day: "\u5929",
    hours: "\u65F6",
    minutes: "\u5206",
    seconds: "\u79D2"
  },
  Calendar: {
    monthFormat: "YYYY\u5E74MM\u6708",
    weekdays: ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"]
  },
  Pagination: {
    prev: "\u4E0A\u4E00\u9875",
    next: "\u4E0B\u4E00\u9875"
  }
};
var zh_CN_default = zhCN;

// src/locale/en_US.ts
var enUS = {
  locale: "en-US",
  LoadMore: {
    loadingText: "Loading...",
    moreText: "Load more",
    noMoreText: "No more"
  },
  SearchBar: {
    placeholder: "Search",
    actionName: "Search"
  },
  NoticeBar: {
    moreText: "More"
  },
  Countdown: {
    day: "d",
    hours: "h",
    minutes: "m",
    seconds: "s"
  },
  Calendar: {
    monthFormat: "MMMM YYYY",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  },
  Pagination: {
    prev: "Previous",
    next: "Next"
  }
};
var en_US_default = enUS;

// src/locale/index.ts
var defaultLocale = zh_CN_default;

// src/components/config-provider/context.ts
var ConfigContext = createContext({
  locale: defaultLocale
});

// src/hooks/useComponentLocale.ts
function useComponentLocale(component) {
  var _a;
  const { locale } = useContext2(ConfigContext);
  return (_a = locale == null ? void 0 : locale[component]) != null ? _a : defaultLocale[component];
}

// src/components/noticebar/index.tsx
function AtNoticebar({
  close = false,
  single = false,
  marquee = false,
  speed = 100,
  moreText,
  showMore = false,
  icon = "",
  customStyle = {},
  className,
  children,
  onClose,
  onGotoMore
}) {
  const locale = useComponentLocale("NoticeBar");
  const resolvedMoreText = moreText != null ? moreText : locale.moreText;
  const [show, setShow] = useState5(true);
  const [animElemId] = useState5(
    () => `J_${Math.ceil(Math.random() * 1e6).toString(36)}`
  );
  const [animationData, setAnimationData] = useState5({
    actions: [{}]
  });
  const [dura, setDura] = useState5(0);
  const isWEAPP = Taro5.getEnv() === Taro5.ENV_TYPE.WEAPP;
  const isALIPAY = Taro5.getEnv() === Taro5.ENV_TYPE.ALIPAY;
  const isWEB = Taro5.getEnv() === Taro5.ENV_TYPE.WEB;
  const timeoutRef = useRef6(null);
  const intervalRef = useRef6(null);
  const animElemIdRef = useRef6(animElemId);
  const initAnimation = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      if (isWEB) {
        const elem = document.querySelector(`.${animElemIdRef.current}`);
        if (!elem) return;
        const width = elem.getBoundingClientRect().width;
        const animDura = width / +speed;
        setDura(animDura);
      } else if (isWEAPP || isALIPAY) {
        const query = Taro5.createSelectorQuery();
        query.select(`.${animElemIdRef.current}`).boundingClientRect().exec((res) => {
          const queryRes = res[0];
          if (!queryRes) return;
          const { width } = queryRes;
          const animDura = width / +speed;
          const animation = Taro5.createAnimation({
            duration: animDura * 1e3,
            timingFunction: "linear"
          });
          const resetAnimation = Taro5.createAnimation({
            duration: 0,
            timingFunction: "linear"
          });
          const resetOpacityAnimation = Taro5.createAnimation({
            duration: 0,
            timingFunction: "linear"
          });
          const animBody = () => {
            resetOpacityAnimation.opacity(0).step();
            setAnimationData(resetOpacityAnimation.export());
            setTimeout(() => {
              resetAnimation.translateX(0).step();
              setAnimationData(resetAnimation.export());
            }, 300);
            setTimeout(() => {
              resetOpacityAnimation.opacity(1).step();
              setAnimationData(resetOpacityAnimation.export());
            }, 600);
            setTimeout(() => {
              animation.translateX(-width).step();
              setAnimationData(animation.export());
            }, 900);
          };
          animBody();
          intervalRef.current = setInterval(animBody, animDura * 1e3 + 1e3);
        });
      }
    }, 1e3);
  }, [isWEB, isWEAPP, isALIPAY, speed]);
  useEffect5(() => {
    if (!marquee) return;
    initAnimation();
  }, [marquee, initAnimation]);
  useEffect5(() => {
    if (!timeoutRef.current) {
      intervalRef.current && clearInterval(intervalRef.current);
      initAnimation();
    }
  }, [
    children,
    single,
    marquee,
    speed,
    icon,
    close,
    showMore,
    resolvedMoreText,
    className,
    customStyle,
    initAnimation
  ]);
  const handleClose = (event) => {
    setShow(false);
    onClose && onClose(event);
  };
  const handleGotoMore = (event) => {
    onGotoMore && onGotoMore(event);
  };
  let resolvedShowMore = showMore;
  if (!single) resolvedShowMore = false;
  const style = {};
  const innerClassName = ["at-noticebar__content-inner"];
  let resolvedClose = close;
  if (marquee) {
    resolvedClose = false;
    innerClassName.push(animElemId);
    style["animation-delay"] = "3s";
    if (dura > 0) {
      style["animation-duration"] = `${dura}s`;
      style["animation-delay"] = "1s";
    }
  }
  const classObject = {
    "at-noticebar--marquee": marquee,
    "at-noticebar--weapp": marquee && (isWEAPP || isALIPAY),
    "at-noticebar--single": !marquee && single
  };
  const iconClass = ["at-icon"];
  if (icon) iconClass.push(`at-icon-${icon}`);
  return show && /* @__PURE__ */ React28.createElement(
    View24,
    {
      className: classNames26("at-noticebar", classObject, className),
      style: customStyle
    },
    resolvedClose && /* @__PURE__ */ React28.createElement(View24, { className: "at-noticebar__close", onClick: handleClose }, /* @__PURE__ */ React28.createElement(Text13, { className: "at-icon at-icon-close" })),
    /* @__PURE__ */ React28.createElement(View24, { className: "at-noticebar__content" }, icon && /* @__PURE__ */ React28.createElement(View24, { className: "at-noticebar__content-icon" }, /* @__PURE__ */ React28.createElement(Text13, { className: classNames26(iconClass, iconClass) })), /* @__PURE__ */ React28.createElement(View24, { className: "at-noticebar__content-text" }, /* @__PURE__ */ React28.createElement(
      View24,
      {
        id: animElemId,
        animation: animationData,
        className: classNames26(innerClassName),
        style
      },
      children
    ))),
    resolvedShowMore && /* @__PURE__ */ React28.createElement(View24, { className: "at-noticebar__more", onClick: handleGotoMore }, /* @__PURE__ */ React28.createElement(Text13, { className: "text" }, resolvedMoreText), /* @__PURE__ */ React28.createElement(View24, { className: "at-noticebar__more-icon" }, /* @__PURE__ */ React28.createElement(Text13, { className: "at-icon at-icon-chevron-right" })))
  );
}
AtNoticebar.propTypes = {
  close: PropTypes23.bool,
  single: PropTypes23.bool,
  marquee: PropTypes23.bool,
  speed: PropTypes23.number,
  moreText: PropTypes23.string,
  showMore: PropTypes23.bool,
  icon: PropTypes23.string,
  customStyle: PropTypes23.oneOfType([PropTypes23.object, PropTypes23.string]),
  onClose: PropTypes23.func,
  onGotoMore: PropTypes23.func
};
var noticebar_default = AtNoticebar;

// src/components/pagination/index.tsx
import classNames27 from "classnames";
import PropTypes24 from "prop-types";
import React29, { useEffect as useEffect6, useState as useState6 } from "react";
import { Text as Text14, View as View25 } from "@tarojs/components";
var MIN_MAXPAGE = 1;
var getMaxPage = (maxPage = 0) => {
  if (maxPage <= 0) return MIN_MAXPAGE;
  return maxPage;
};
var createPickerRange = (max) => {
  const range = new Array(max).fill(0).map((_val, index) => index + 1);
  return range;
};
function AtPagination({
  current = 1,
  total = 0,
  pageSize = 20,
  icon = false,
  customStyle = {},
  className,
  onPageChange
}) {
  const locale = useComponentLocale("Pagination");
  const initialMaxPage = getMaxPage(Math.ceil(total / pageSize));
  const [currentPage, setCurrentPage] = useState6(current || 1);
  const [maxPage, setMaxPage] = useState6(initialMaxPage);
  const [, setPickerRange] = useState6(() => createPickerRange(initialMaxPage));
  useEffect6(() => {
    const newMaxPage = getMaxPage(Math.ceil(total / pageSize));
    setMaxPage((prev) => {
      if (newMaxPage !== prev) {
        setPickerRange(createPickerRange(newMaxPage));
        return newMaxPage;
      }
      return prev;
    });
    if (typeof current === "number") {
      setCurrentPage((prev) => current !== prev ? current : prev);
    }
  }, [total, pageSize, current]);
  const onPrev = () => {
    let nextPage = currentPage;
    const originCur = nextPage;
    nextPage -= 1;
    nextPage = Math.max(1, nextPage);
    if (originCur === nextPage) return;
    onPageChange && onPageChange({ type: "prev", current: nextPage });
    setCurrentPage(nextPage);
  };
  const onNext = () => {
    let nextPage = currentPage;
    const originCur = nextPage;
    nextPage += 1;
    nextPage = Math.min(maxPage, nextPage);
    if (originCur === nextPage) return;
    onPageChange && onPageChange({ type: "next", current: nextPage });
    setCurrentPage(nextPage);
  };
  const rootClassName = ["at-pagination"];
  const prevDisabled = maxPage === MIN_MAXPAGE || currentPage === 1;
  const nextDisabled = maxPage === MIN_MAXPAGE || currentPage === maxPage;
  const classObject = {
    "at-pagination--icon": icon
  };
  return /* @__PURE__ */ React29.createElement(
    View25,
    {
      className: classNames27(rootClassName, classObject, className),
      style: customStyle
    },
    /* @__PURE__ */ React29.createElement(View25, { className: "at-pagination__btn-prev" }, icon && /* @__PURE__ */ React29.createElement(button_default, { onClick: onPrev, size: "small", disabled: prevDisabled }, /* @__PURE__ */ React29.createElement(Text14, { className: "at-icon at-icon-chevron-left" })), !icon && /* @__PURE__ */ React29.createElement(button_default, { onClick: onPrev, size: "small", disabled: prevDisabled }, locale.prev)),
    /* @__PURE__ */ React29.createElement(View25, { className: "at-pagination__number" }, /* @__PURE__ */ React29.createElement(Text14, { className: "at-pagination__number-current" }, currentPage), "/", maxPage),
    /* @__PURE__ */ React29.createElement(View25, { className: "at-pagination__btn-next" }, icon && /* @__PURE__ */ React29.createElement(button_default, { onClick: onNext, size: "small", disabled: nextDisabled }, /* @__PURE__ */ React29.createElement(Text14, { className: "at-icon at-icon-chevron-right" })), !icon && /* @__PURE__ */ React29.createElement(button_default, { onClick: onNext, size: "small", disabled: nextDisabled }, locale.next))
  );
}
AtPagination.propTypes = {
  current: PropTypes24.number,
  total: PropTypes24.number,
  pageSize: PropTypes24.number,
  icon: PropTypes24.bool,
  customStyle: PropTypes24.oneOfType([PropTypes24.object, PropTypes24.string]),
  onPageChange: PropTypes24.func
};
var pagination_default = AtPagination;

// src/components/progress/index.tsx
import classNames28 from "classnames";
import PropTypes25 from "prop-types";
import React30 from "react";
import { Text as Text15, View as View26 } from "@tarojs/components";
function AtProgress({
  color,
  percent: percentProp,
  strokeWidth,
  status,
  isHidePercent,
  className
}) {
  let percent = percentProp;
  if (typeof percent !== "number") {
    percent = 0;
  }
  if (percent < 0) {
    percent = 0;
  } else if (percent > 100) {
    percent = 100;
  }
  const rootClass = classNames28(
    "at-progress",
    {
      [`at-progress--${status}`]: !!status
    },
    className
  );
  const iconClass = classNames28("at-icon", {
    "at-icon-close-circle": status === "error",
    "at-icon-check-circle": status === "success"
  });
  const progressStyle = {
    width: percent && `${+percent}%`,
    height: strokeWidth && `${+strokeWidth}px`,
    backgroundColor: color
  };
  return /* @__PURE__ */ React30.createElement(View26, { className: rootClass }, /* @__PURE__ */ React30.createElement(View26, { className: "at-progress__outer" }, /* @__PURE__ */ React30.createElement(View26, { className: "at-progress__outer-inner" }, /* @__PURE__ */ React30.createElement(
    View26,
    {
      className: "at-progress__outer-inner-background",
      style: progressStyle
    }
  ))), !isHidePercent && /* @__PURE__ */ React30.createElement(View26, { className: "at-progress__content" }, !status || status === "progress" ? `${percent}%` : /* @__PURE__ */ React30.createElement(Text15, { className: iconClass })));
}
AtProgress.propTypes = {
  color: PropTypes25.string,
  status: PropTypes25.string,
  percent: PropTypes25.number,
  strokeWidth: PropTypes25.number,
  isHidePercent: PropTypes25.bool
};

// src/components/radio/index.tsx
import classNames29 from "classnames";
import PropTypes26 from "prop-types";
import React31 from "react";
import { Text as Text16, View as View27 } from "@tarojs/components";
function AtRadio({
  customStyle = "",
  className = "",
  value = "",
  options = [],
  onClick = noop
}) {
  const handleClick = (option, event) => {
    if (option.disabled) return;
    onClick(option.value, event);
  };
  return /* @__PURE__ */ React31.createElement(View27, { className: classNames29("at-radio", className), style: customStyle }, options.map((option) => /* @__PURE__ */ React31.createElement(
    View27,
    {
      key: option.value,
      onClick: (event) => handleClick(option, event),
      className: classNames29({
        "at-radio__option": true,
        "at-radio__option--disabled": option.disabled
      })
    },
    /* @__PURE__ */ React31.createElement(View27, { className: "at-radio__option-wrap" }, /* @__PURE__ */ React31.createElement(View27, { className: "at-radio__option-container" }, /* @__PURE__ */ React31.createElement(View27, { className: "at-radio__title" }, option.label), /* @__PURE__ */ React31.createElement(
      View27,
      {
        className: classNames29({
          "at-radio__icon": true,
          "at-radio__icon--checked": value === option.value
        })
      },
      /* @__PURE__ */ React31.createElement(Text16, { className: "at-icon at-icon-check" })
    )), option.desc && /* @__PURE__ */ React31.createElement(View27, { className: "at-radio__desc" }, option.desc))
  )));
}
AtRadio.propTypes = {
  customStyle: PropTypes26.oneOfType([PropTypes26.object, PropTypes26.string]),
  className: PropTypes26.oneOfType([PropTypes26.array, PropTypes26.string]),
  value: PropTypes26.string,
  options: PropTypes26.array,
  onClick: PropTypes26.func
};
var radio_default = AtRadio;

// src/components/rate/index.tsx
import classNames30 from "classnames";
import PropTypes27 from "prop-types";
import React32 from "react";
import { Text as Text17, View as View28 } from "@tarojs/components";
function AtRate({
  customStyle = "",
  className = "",
  value = 0,
  max = 5,
  size = 0,
  margin = 5,
  onChange
}) {
  const handleClick = (event) => {
    onChange && onChange(event);
  };
  const iconStyle = {
    marginRight: pxTransform(margin)
  };
  const starIconStyle = {
    fontSize: size ? `${size}px` : ""
  };
  const classNameArr = [];
  const floorValue = Math.floor(value);
  const ceilValue = Math.ceil(value);
  for (let i = 0; i < max; i++) {
    if (floorValue > i) {
      classNameArr.push("at-rate__icon at-rate__icon--on");
    } else if (ceilValue - 1 === i) {
      classNameArr.push("at-rate__icon at-rate__icon--half");
    } else {
      classNameArr.push("at-rate__icon at-rate__icon--off");
    }
  }
  return /* @__PURE__ */ React32.createElement(View28, { className: classNames30("at-rate", className), style: customStyle }, classNameArr.map((cls, i) => /* @__PURE__ */ React32.createElement(
    View28,
    {
      className: cls,
      key: `at-rate-star-${i}`,
      style: iconStyle,
      onClick: handleClick.bind(null, i + 1)
    },
    /* @__PURE__ */ React32.createElement(Text17, { className: "at-icon at-icon-star-2", style: starIconStyle }),
    /* @__PURE__ */ React32.createElement(View28, { className: "at-rate__left" }, /* @__PURE__ */ React32.createElement(
      Text17,
      {
        className: "at-icon at-icon-star-2",
        style: starIconStyle
      }
    ))
  )));
}
AtRate.propTypes = {
  customStyle: PropTypes27.oneOfType([PropTypes27.object, PropTypes27.string]),
  className: PropTypes27.oneOfType([PropTypes27.array, PropTypes27.string]),
  size: PropTypes27.oneOfType([PropTypes27.string, PropTypes27.number]),
  value: PropTypes27.number,
  max: PropTypes27.number,
  margin: PropTypes27.number,
  onChange: PropTypes27.func
};
var rate_default = AtRate;

// src/components/segmented-control/index.tsx
import classNames31 from "classnames";
import PropTypes28 from "prop-types";
import React33 from "react";
import { View as View29 } from "@tarojs/components";
function AtSegmentedControl({
  customStyle = "",
  className = "",
  disabled = false,
  values = [],
  selectedColor = "",
  current = 0,
  color = "",
  fontSize = 28,
  onClick = noop
}) {
  const handleClick = (index, event) => {
    if (disabled) return;
    onClick(index, event);
  };
  const rootStyle = {
    borderColor: selectedColor
  };
  const itemStyle = {
    color: selectedColor,
    fontSize: pxTransform(fontSize),
    borderColor: selectedColor,
    backgroundColor: color
  };
  const selectedItemStyle = {
    color,
    fontSize: pxTransform(fontSize),
    borderColor: selectedColor,
    backgroundColor: selectedColor
  };
  const rootCls = classNames31(
    "at-segmented-control",
    {
      "at-segmented-control--disabled": disabled
    },
    className
  );
  return /* @__PURE__ */ React33.createElement(View29, { className: rootCls, style: mergeStyle(rootStyle, customStyle) }, values.map((value, i) => /* @__PURE__ */ React33.createElement(
    View29,
    {
      className: classNames31("at-segmented-control__item", {
        "at-segmented-control__item--active": current === i
      }),
      style: current === i ? selectedItemStyle : itemStyle,
      key: value,
      onClick: (event) => handleClick(i, event)
    },
    value
  )));
}
AtSegmentedControl.propTypes = {
  customStyle: PropTypes28.oneOfType([PropTypes28.object, PropTypes28.string]),
  className: PropTypes28.oneOfType([PropTypes28.array, PropTypes28.string]),
  current: PropTypes28.number,
  color: PropTypes28.string,
  fontSize: PropTypes28.oneOfType([PropTypes28.string, PropTypes28.number]),
  disabled: PropTypes28.bool,
  values: PropTypes28.array,
  onClick: PropTypes28.func
};
var segmented_control_default = AtSegmentedControl;

// src/components/switch/index.tsx
import classNames32 from "classnames";
import PropTypes29 from "prop-types";
import React34 from "react";
import { Switch as Switch2, View as View30 } from "@tarojs/components";
function AtSwitch({
  customStyle = "",
  className = "",
  title = "",
  color = "#6190e8",
  border = true,
  disabled = false,
  checked = false,
  onChange
}) {
  const handleChange = (event) => {
    const { value, checked: eventChecked } = event.detail;
    const state = typeof value === "undefined" ? eventChecked : value;
    onChange && onChange(state);
  };
  const rootCls = classNames32(
    "at-switch",
    {
      "at-switch--without-border": !border
    },
    className
  );
  const containerCls = classNames32("at-switch__container", {
    "at-switch--disabled": disabled
  });
  return /* @__PURE__ */ React34.createElement(View30, { className: rootCls, style: customStyle }, /* @__PURE__ */ React34.createElement(View30, { className: "at-switch__title" }, title), /* @__PURE__ */ React34.createElement(View30, { className: containerCls }, /* @__PURE__ */ React34.createElement(View30, { className: "at-switch__mask" }), /* @__PURE__ */ React34.createElement(
    Switch2,
    {
      className: "at-switch__switch",
      checked,
      color,
      onChange: handleChange
    }
  )));
}
AtSwitch.propTypes = {
  customStyle: PropTypes29.oneOfType([PropTypes29.object, PropTypes29.string]),
  className: PropTypes29.oneOfType([PropTypes29.array, PropTypes29.string]),
  title: PropTypes29.string,
  color: PropTypes29.string,
  checked: PropTypes29.bool,
  border: PropTypes29.bool,
  disabled: PropTypes29.bool,
  onChange: PropTypes29.func
};
var switch_default = AtSwitch;

// src/components/tab-bar/index.tsx
import classNames33 from "classnames";
import PropTypes30 from "prop-types";
import React35 from "react";
import { Image as Image5, Text as Text18, View as View31 } from "@tarojs/components";
function AtTabBar({
  customStyle = "",
  className = "",
  fixed = false,
  backgroundColor,
  tabList = [],
  current = 0,
  color,
  iconSize,
  fontSize,
  selectedColor,
  onClick
}) {
  const handleClick = (index, event) => {
    onClick && onClick(index, event);
  };
  const defaultStyle = {
    color: color || ""
  };
  const selectedStyle = {
    color: selectedColor || ""
  };
  const titleStyle = {
    fontSize: fontSize ? `${fontSize}px` : ""
  };
  const rootStyle = {
    backgroundColor: backgroundColor || ""
  };
  const imgStyle = {
    width: `${iconSize}px`,
    height: `${iconSize}px`
  };
  return /* @__PURE__ */ React35.createElement(
    View31,
    {
      className: classNames33(
        {
          "at-tab-bar": true,
          "at-tab-bar--fixed": fixed
        },
        className
      ),
      style: mergeStyle(rootStyle, customStyle)
    },
    tabList.map((item, i) => /* @__PURE__ */ React35.createElement(
      View31,
      {
        className: classNames33("at-tab-bar__item", {
          "at-tab-bar__item--active": current === i
        }),
        style: current === i ? selectedStyle : defaultStyle,
        key: i,
        onClick: (event) => handleClick(i, event)
      },
      item.iconType ? /* @__PURE__ */ React35.createElement(
        AtBadge,
        {
          dot: !!item.dot,
          value: item.text,
          maxValue: Number(item.max)
        },
        /* @__PURE__ */ React35.createElement(View31, { className: "at-tab-bar__icon" }, /* @__PURE__ */ React35.createElement(
          Text18,
          {
            className: classNames33(
              `${item.iconPrefixClass || "at-icon"}`,
              {
                [`${item.iconPrefixClass || "at-icon"}-${item.selectedIconType}`]: current === i && item.selectedIconType,
                [`${item.iconPrefixClass || "at-icon"}-${item.iconType}`]: !(current === i && item.selectedIconType)
              }
            ),
            style: {
              color: current === i ? selectedColor : color,
              fontSize: iconSize ? `${iconSize}px` : ""
            }
          }
        ))
      ) : null,
      item.image ? /* @__PURE__ */ React35.createElement(
        AtBadge,
        {
          dot: !!item.dot,
          value: item.text,
          maxValue: Number(item.max)
        },
        /* @__PURE__ */ React35.createElement(View31, { className: "at-tab-bar__icon" }, /* @__PURE__ */ React35.createElement(
          Image5,
          {
            className: classNames33("at-tab-bar__inner-img", {
              "at-tab-bar__inner-img--inactive": current !== i
            }),
            mode: "widthFix",
            src: item.selectedImage || item.image,
            style: imgStyle
          }
        ), /* @__PURE__ */ React35.createElement(
          Image5,
          {
            className: classNames33("at-tab-bar__inner-img", {
              "at-tab-bar__inner-img--inactive": current === i
            }),
            mode: "widthFix",
            src: item.image,
            style: imgStyle
          }
        ))
      ) : null,
      /* @__PURE__ */ React35.createElement(View31, null, /* @__PURE__ */ React35.createElement(
        AtBadge,
        {
          dot: item.iconType || item.image ? false : !!item.dot,
          value: item.iconType || item.image ? "" : item.text,
          maxValue: item.iconType || item.image ? 0 : Number(item.max)
        },
        /* @__PURE__ */ React35.createElement(View31, { className: "at-tab-bar__title", style: titleStyle }, item.title)
      ))
    ))
  );
}
AtTabBar.propTypes = {
  customStyle: PropTypes30.oneOfType([PropTypes30.object, PropTypes30.string]),
  className: PropTypes30.oneOfType([PropTypes30.array, PropTypes30.string]),
  fixed: PropTypes30.bool,
  backgroundColor: PropTypes30.string,
  current: PropTypes30.number,
  iconSize: PropTypes30.oneOfType([PropTypes30.number, PropTypes30.string]),
  fontSize: PropTypes30.oneOfType([PropTypes30.number, PropTypes30.string]),
  color: PropTypes30.string,
  selectedColor: PropTypes30.string,
  tabList: PropTypes30.array,
  onClick: PropTypes30.func
};
var tab_bar_default = AtTabBar;

// src/components/tabs/index.tsx
import classNames34 from "classnames";
import PropTypes31 from "prop-types";
import React36, { useEffect as useEffect7, useRef as useRef7, useState as useState7 } from "react";
import { ScrollView as ScrollView3, View as View32 } from "@tarojs/components";
import Taro6 from "@tarojs/taro";
var ENV2 = Taro6.getEnv();
var MIN_DISTANCE = 100;
var MAX_INTERVAL = 10;
function AtTabs({
  customStyle = "",
  className = "",
  tabDirection = "horizontal",
  height = "",
  current = 0,
  swipeable = true,
  scroll = false,
  animated = true,
  tabList = [],
  onClick,
  children
}) {
  const tabIdRef = useRef7(isTest() ? "tabs-AOTU2018" : uuid());
  const touchDotRef = useRef7(0);
  const timerRef = useRef7(null);
  const intervalRef = useRef7(0);
  const isMovingRef = useRef7(false);
  const tabHeaderRef = useRef7(null);
  const [scrollState, setScrollState] = useState7({
    _scrollLeft: 0,
    _scrollTop: 0,
    _scrollIntoView: ""
  });
  const getTabHeaderRef = () => {
    if (ENV2 === Taro6.ENV_TYPE.WEB) {
      tabHeaderRef.current = document.getElementById(tabIdRef.current);
    }
  };
  const updateState = (idx) => {
    var _a;
    if (scroll) {
      switch (ENV2) {
        case Taro6.ENV_TYPE.WEAPP:
        case Taro6.ENV_TYPE.ALIPAY:
        case Taro6.ENV_TYPE.SWAN: {
          const index = Math.max(idx - 1, 0);
          setScrollState((prev) => __spreadProps(__spreadValues({}, prev), {
            _scrollIntoView: `tab${tabIdRef.current}${index}`
          }));
          break;
        }
        case Taro6.ENV_TYPE.WEB: {
          const index = Math.max(idx - 1, 0);
          const prevTabItem = (_a = tabHeaderRef.current) == null ? void 0 : _a.children[index];
          prevTabItem && setScrollState((prev) => __spreadProps(__spreadValues({}, prev), {
            _scrollTop: prevTabItem.offsetTop,
            _scrollLeft: prevTabItem.offsetLeft
          }));
          break;
        }
        default: {
          console.warn("AtTab \u7EC4\u4EF6\u5728\u8BE5\u73AF\u5883\u8FD8\u672A\u9002\u914D");
          break;
        }
      }
    }
  };
  const handleClick = (index, event) => {
    onClick && onClick(index, event);
  };
  const handleTouchStart = (e) => {
    if (!swipeable || tabDirection === "vertical") return;
    touchDotRef.current = e.touches[0].pageX;
    timerRef.current = setInterval(() => {
      intervalRef.current++;
    }, 100);
  };
  const handleTouchMove = (e) => {
    if (!swipeable || tabDirection === "vertical") return;
    const touchMove = e.touches[0].pageX;
    const moveDistance = touchMove - touchDotRef.current;
    const maxIndex = tabList.length;
    if (!isMovingRef.current && intervalRef.current < MAX_INTERVAL && touchDotRef.current > 20) {
      if (current + 1 < maxIndex && moveDistance <= -MIN_DISTANCE) {
        isMovingRef.current = true;
        handleClick(current + 1, e);
      } else if (current - 1 >= 0 && moveDistance >= MIN_DISTANCE) {
        isMovingRef.current = true;
        handleClick(current - 1, e);
      }
    }
  };
  const handleTouchEnd = () => {
    if (!swipeable || tabDirection === "vertical") return;
    timerRef.current && clearInterval(timerRef.current);
    intervalRef.current = 0;
    isMovingRef.current = false;
  };
  useEffect7(() => {
    getTabHeaderRef();
    updateState(current);
    return () => {
      tabHeaderRef.current = null;
    };
  }, []);
  const prevScrollRef = useRef7(scroll);
  const prevCurrentRef = useRef7(current);
  const isMountRef = useRef7(true);
  useEffect7(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      return;
    }
    if (scroll !== prevScrollRef.current) {
      getTabHeaderRef();
      prevScrollRef.current = scroll;
    }
    if (current !== prevCurrentRef.current) {
      updateState(current);
      prevCurrentRef.current = current;
    }
  }, [scroll, current]);
  const { _scrollLeft, _scrollTop, _scrollIntoView } = scrollState;
  const heightStyle = { height };
  const underlineStyle = {
    height: tabDirection === "vertical" ? `${tabList.length * 100}%` : "1PX",
    width: tabDirection === "horizontal" ? `${tabList.length * 100}%` : "1PX"
  };
  const bodyStyle = {};
  let transformStyle = `translate3d(0px, -${current * 100}%, 0px)`;
  if (tabDirection === "horizontal") {
    transformStyle = `translate3d(-${current * 100}%, 0px, 0px)`;
  }
  Object.assign(bodyStyle, {
    transform: transformStyle
  });
  if (!animated) {
    bodyStyle.transition = "unset";
  }
  const tabItems = tabList.map((item, idx) => {
    const itemCls = classNames34({
      "at-tabs__item": true,
      "at-tabs__item--active": current === idx
    });
    return /* @__PURE__ */ React36.createElement(
      View32,
      {
        className: itemCls,
        id: `tab${tabIdRef.current}${idx}`,
        key: `at-tabs-item-${idx}`,
        onClick: (event) => handleClick(idx, event)
      },
      item.title,
      /* @__PURE__ */ React36.createElement(View32, { className: "at-tabs__item-underline" })
    );
  });
  const rootCls = classNames34(
    {
      "at-tabs": true,
      "at-tabs--scroll": scroll,
      [`at-tabs--${tabDirection}`]: true,
      [`at-tabs--${ENV2}`]: true
    },
    className
  );
  const scrollX = tabDirection === "horizontal";
  const scrollY = tabDirection === "vertical";
  return /* @__PURE__ */ React36.createElement(View32, { className: rootCls, style: mergeStyle(heightStyle, customStyle) }, scroll ? /* @__PURE__ */ React36.createElement(
    ScrollView3,
    {
      id: tabIdRef.current,
      className: "at-tabs__header",
      style: heightStyle,
      scrollX,
      scrollY,
      scrollWithAnimation: true,
      scrollLeft: _scrollLeft,
      scrollTop: _scrollTop,
      scrollIntoView: _scrollIntoView
    },
    tabItems
  ) : /* @__PURE__ */ React36.createElement(View32, { id: tabIdRef.current, className: "at-tabs__header" }, tabItems), /* @__PURE__ */ React36.createElement(
    View32,
    {
      className: "at-tabs__body",
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onTouchMove: handleTouchMove,
      style: mergeStyle(bodyStyle, heightStyle)
    },
    /* @__PURE__ */ React36.createElement(View32, { className: "at-tabs__underline", style: underlineStyle }),
    children
  ));
}
AtTabs.propTypes = {
  customStyle: PropTypes31.oneOfType([PropTypes31.object, PropTypes31.string]),
  className: PropTypes31.oneOfType([PropTypes31.array, PropTypes31.string]),
  height: PropTypes31.string,
  tabDirection: PropTypes31.oneOf(["horizontal", "vertical"]),
  current: PropTypes31.number,
  swipeable: PropTypes31.bool,
  scroll: PropTypes31.bool,
  animated: PropTypes31.bool,
  tabList: PropTypes31.array,
  onClick: PropTypes31.func
};
var tabs_default = AtTabs;

// src/components/tabs-pane/index.tsx
import classNames35 from "classnames";
import PropTypes32 from "prop-types";
import React37 from "react";
import { View as View33 } from "@tarojs/components";
function AtTabsPane({
  customStyle = "",
  className = "",
  tabDirection = "horizontal",
  index = 0,
  current = 0,
  children
}) {
  return /* @__PURE__ */ React37.createElement(
    View33,
    {
      className: classNames35(
        {
          "at-tabs-pane": true,
          "at-tabs-pane--vertical": tabDirection === "vertical",
          "at-tabs-pane--active": index === current,
          "at-tabs-pane--inactive": index !== current
        },
        className
      ),
      style: customStyle
    },
    children
  );
}
AtTabsPane.propTypes = {
  customStyle: PropTypes32.oneOfType([PropTypes32.object, PropTypes32.string]),
  className: PropTypes32.oneOfType([PropTypes32.array, PropTypes32.string]),
  tabDirection: PropTypes32.oneOf(["horizontal", "vertical"]),
  index: PropTypes32.number,
  current: PropTypes32.number
};
var tabs_pane_default = AtTabsPane;

// src/components/tag/index.tsx
import classNames36 from "classnames";
import PropTypes33 from "prop-types";
import React38 from "react";
import { View as View34 } from "@tarojs/components";
var SIZE_CLASS3 = {
  normal: "normal",
  small: "small"
};
var TYPE_CLASS2 = {
  primary: "primary"
};
function AtTag({
  size = "normal",
  type = "",
  name = "",
  circle = false,
  disabled = false,
  active = false,
  customStyle = {},
  className,
  children,
  onClick
}) {
  const handleClick = (event) => {
    if (!disabled) {
      typeof onClick === "function" && onClick(
        {
          name,
          active
        },
        event
      );
    }
  };
  const rootClassName = ["at-tag"];
  const classObject = {
    [`at-tag--${SIZE_CLASS3[size]}`]: SIZE_CLASS3[size],
    [`at-tag--${type}`]: TYPE_CLASS2[type],
    "at-tag--disabled": disabled,
    "at-tag--active": active,
    "at-tag--circle": circle
  };
  return /* @__PURE__ */ React38.createElement(
    View34,
    {
      className: classNames36(rootClassName, classObject, className),
      style: customStyle,
      onClick: handleClick
    },
    children
  );
}
AtTag.propTypes = {
  size: PropTypes33.oneOf(["normal", "small"]),
  type: PropTypes33.oneOf(["", "primary"]),
  name: PropTypes33.string,
  circle: PropTypes33.bool,
  active: PropTypes33.bool,
  disabled: PropTypes33.bool,
  customStyle: PropTypes33.oneOfType([PropTypes33.object, PropTypes33.string]),
  onClick: PropTypes33.func
};

// src/components/textarea/index.tsx
import classNames37 from "classnames";
import PropTypes34 from "prop-types";
import React39 from "react";
import { Textarea, View as View35 } from "@tarojs/components";
import Taro7 from "@tarojs/taro";
function getMaxLength(maxLength, textOverflowForbidden) {
  if (!textOverflowForbidden) {
    return maxLength + 500;
  }
  return maxLength;
}
function AtTextarea({
  customStyle = "",
  className = "",
  cursorSpacing = 100,
  maxLength = 200,
  placeholder = "",
  disabled = false,
  autoFocus = false,
  focus = false,
  showConfirmBar = false,
  selectionStart = -1,
  selectionEnd = -1,
  count = true,
  fixed = false,
  height = "",
  textOverflowForbidden = true,
  value,
  placeholderStyle,
  placeholderClass,
  onChange = noop,
  onFocus,
  onBlur,
  onConfirm,
  onLinechange
}) {
  const ENV4 = Taro7.getEnv();
  const handleInput = (event) => {
    onChange(event.detail.value, event);
  };
  const handleFocus = (event) => {
    onFocus && onFocus(event);
  };
  const handleBlur = (event) => {
    onBlur && onBlur(event);
  };
  const handleConfirm = (event) => {
    onConfirm && onConfirm(event);
  };
  const handleLinechange = (event) => {
    onLinechange && onLinechange(event);
  };
  const _maxLength = parseInt(maxLength.toString());
  const actualMaxLength = getMaxLength(_maxLength, textOverflowForbidden);
  const textareaStyle = height ? `height:${pxTransform(Number(height))}` : "";
  const rootCls = classNames37(
    "at-textarea",
    `at-textarea--${ENV4}`,
    {
      "at-textarea--error": _maxLength < (value || "").length
    },
    className
  );
  const placeholderCls = classNames37("placeholder", placeholderClass);
  return /* @__PURE__ */ React39.createElement(View35, { className: rootCls, style: customStyle }, /* @__PURE__ */ React39.createElement(
    Textarea,
    {
      className: "at-textarea__textarea",
      style: textareaStyle,
      placeholderStyle,
      placeholderClass: placeholderCls,
      cursorSpacing,
      value: value || "",
      maxlength: actualMaxLength,
      placeholder,
      disabled,
      autoFocus,
      focus,
      showConfirmBar,
      selectionStart,
      selectionEnd,
      fixed,
      onInput: handleInput,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onConfirm: handleConfirm,
      onLineChange: handleLinechange
    }
  ), count && /* @__PURE__ */ React39.createElement(View35, { className: "at-textarea__counter" }, (value || "").length, "/", _maxLength));
}
AtTextarea.propTypes = {
  customStyle: PropTypes34.oneOfType([PropTypes34.object, PropTypes34.string]),
  className: PropTypes34.oneOfType([PropTypes34.array, PropTypes34.string]),
  value: PropTypes34.string,
  cursorSpacing: PropTypes34.number,
  maxLength: PropTypes34.oneOfType([PropTypes34.string, PropTypes34.number]),
  placeholderClass: PropTypes34.string,
  placeholderStyle: PropTypes34.string,
  placeholder: PropTypes34.string,
  disabled: PropTypes34.bool,
  autoFocus: PropTypes34.bool,
  focus: PropTypes34.bool,
  showConfirmBar: PropTypes34.bool,
  selectionStart: PropTypes34.number,
  selectionEnd: PropTypes34.number,
  count: PropTypes34.bool,
  textOverflowForbidden: PropTypes34.bool,
  fixed: PropTypes34.bool,
  height: PropTypes34.oneOfType([PropTypes34.string, PropTypes34.number]),
  onLinechange: PropTypes34.func,
  onChange: PropTypes34.func.isRequired,
  onFocus: PropTypes34.func,
  onBlur: PropTypes34.func,
  onConfirm: PropTypes34.func
};
var textarea_default = AtTextarea;

// src/components/timeline/index.tsx
import classNames38 from "classnames";
import PropTypes35 from "prop-types";
import React40 from "react";
import { Text as Text19, View as View36 } from "@tarojs/components";
function AtTimeline({
  pending = false,
  items = [],
  customStyle = {},
  className,
  onClickItem
}) {
  const rootClassName = ["at-timeline"];
  if (pending) rootClassName.push("at-timeline--pending");
  const rootClassObject = {
    "at-timeline--pending": pending
  };
  const itemElems = items.map((item, index) => {
    const { title = "", color, icon, content = [] } = item;
    const iconClass = classNames38({
      "at-icon": true,
      [`at-icon-${icon}`]: icon
    });
    const itemRootClassName = ["at-timeline-item"];
    if (color) itemRootClassName.push(`at-timeline-item--${color}`);
    const dotClass = [];
    if (icon) {
      dotClass.push("at-timeline-item__icon");
    } else {
      dotClass.push("at-timeline-item__dot");
    }
    const handleItemClick = (itemIndex, e) => {
      onClickItem == null ? void 0 : onClickItem(itemIndex, e);
    };
    return /* @__PURE__ */ React40.createElement(
      View36,
      {
        className: classNames38(itemRootClassName),
        key: `at-timeline-item-${index}`,
        onClick: (e) => handleItemClick(index, e)
      },
      /* @__PURE__ */ React40.createElement(View36, { className: "at-timeline-item__tail" }),
      /* @__PURE__ */ React40.createElement(View36, { className: classNames38(dotClass) }, icon && /* @__PURE__ */ React40.createElement(Text19, { className: iconClass })),
      /* @__PURE__ */ React40.createElement(View36, { className: "at-timeline-item__content" }, /* @__PURE__ */ React40.createElement(View36, { className: "at-timeline-item__content-item" }, title), content.map((sub, subIndex) => /* @__PURE__ */ React40.createElement(
        View36,
        {
          className: "at-timeline-item__content-item at-timeline-item__content--sub",
          key: subIndex
        },
        sub
      )))
    );
  });
  return /* @__PURE__ */ React40.createElement(
    View36,
    {
      className: classNames38(rootClassName, rootClassObject, className),
      style: customStyle
    },
    itemElems
  );
}
AtTimeline.propTypes = {
  pending: PropTypes35.bool,
  items: PropTypes35.arrayOf(PropTypes35.object),
  customStyle: PropTypes35.oneOfType([PropTypes35.object, PropTypes35.string])
};

// src/components/toast/index.tsx
import classNames39 from "classnames";
import PropTypes36 from "prop-types";
import React41, { useEffect as useEffect8, useRef as useRef8, useState as useState8 } from "react";
import { Image as Image6, Text as Text20, View as View37 } from "@tarojs/components";

// src/components/toast/img.json
var img_default = {
  error: "data:image/png;base64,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",
  success: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAAXNSR0IArs4c6QAAGfFJREFUeAHtnWusXmWVx3soFES0QAsFp+lQLuIFCHyZUjRDWz4pYIxA0SiUW4uGYRwlVRg6ZVRmxjBRHD/QSdPqSImXTjKSiKLggEIpycQBA8g9HO5QaAslU7BQOPP7H/bb8563736eZ99vayX/s/e7n9ta/7XW2ZdnX0ammBTCwNjY2AF0fBiYGy1nsZwJZvQt38v63mBa35LVKW+CHX3L7axvAZv7lptYfxKMajkyMvIKS5OcGRjJub/OdUciHITRx0U4NloeyXI6KFO2Mdjj4D5wf7S8j8R5mXWTlAxYgiQkjoSYTZOFYFGEOQm7KLv6Uwx4G7hdSxLmubIVaPJ4liAe70V7iF5CaPlBT5O6Fz+Kgr2Eud32MG53WYIM4YekmM/mxeAUcAxoK09j2PYA+G+wnmS5m6VJHwNtdXyfiWGrJMVcap4TQecQXRSdw6wTSBad/HdeOp0gJIVOpLWnUGJ8HHSaD+zvifYsG4CSRXsWXQDopHQuIEiKqXj6E+BccDrYB5jEM/Bnin4Brge/Ilneia/avpLOJAiJsRfu057icnBUSa7U3MUjEXT48hLon894jd/98x2a/5D0z4tonuT9oH/+RJeWdRh4dATNr5QhjzHIt4EOwd4qY8Cqx2h9gpAY2kNcCL4G5hRAuA5HlAQPR8teQjxCECkZChdsVPL0kqW3/FC0rQgfP03f14C12Kg9jEnTGCBo9gPLwQsgb3mYDq8DZ4Ky/nsndoF0i3SUrtI5bxG34ni/xMpZg2oYwFkHgJVgC8hLRuloLfgC+EA1lmUfVbqDzwPZMgryEnEtznV7jUkdGcA5U8Gl4FWQhzxGJ3J6ay/5yrbIRtmah4h7+UAXQkzqwgAOORHcA7LKVjpYBU6qi21l6YHN8yPbxUFWkS/mlaW7jRPDAE6YAVaDd0BaeZOGN4IzgK4YdVrgYBr4DBAn4iatyCfyjS4gmJTJAKSPgAvBZpBWXqbhClDbk+wyOR02FtzoH9CVQFylFflIviriatowtbu9DaKPBxtBWnmehl8FehbDJIABcQW+Ap4DaUU+Oz5gOKuShgHI3QPoP/5OkEZGafQl0PnDqDT8q424A18EoyCNyHfaI+2RVgdrN4QBCD0Y3ALSiK7/nwf2HNK1bUrBgLgES0DauRX58uAUQ1uTQQYgcgHQYVFS0bX5ZcD+Ww2SmtNvcQuWAnGdVOTTBTmp0r1uIE/kax7ibZBEdPVEE2F28l1S2MC1TubXAHGfRHTIJR/bP7EkvoKwWeC3IKn8kQadm8NIwm2RdeFecyn3JnUa9eVrvdTCxMcARC0ESe+f2kabvwM2g+sjuOBy+QB8GcgnSUQ+X1iwes3uHoLOAW8lYZW668Ghzba8fdrLJ+CnIInI93okwWSQAYi5DCQ5hn2d+rqN3aTGDOCjC8B2ECqKgctqbFK5qkGGZsWvCWUvqvcgS71MwaQBDOCrj4I/Rb4LXSgmuj37DgG6nv4foYxF9X7E0mbBG5AY/Sris31BUl+rfjfnryLCbmIZKtpNn99Puq03jwF8uAQkOeRSjOzbPEszaIzBBwLdmxMq2j1/JMOQ1rRGDODLD4MHQp1PPcXKgTUyoThVZCi4H4TKrVS0RzqLc0klPcun4DehQUA9xUy7kwQDdRyaZM/xE+rrDR8mLWQA3+4FfgxCRbHTzsMtDNMJeZJzju9Tv9tXMVqYFIMmycfgeyBUFEPtOnHHIJGgq0+hcuUgkfa73QwQGFeEBgf1FEvt+eeJMaHzHLp57aJ2h4JZF8cAvteTh4qBENF7uZovWKoZ8hB5g0qfbr7FZkEWBoiBTwHFQog0e8YdC3VvVcjtI7oHR+/JNTEGphALp4KQe/IUW828dwvFFwUaSTWbALS8mMwAMbEEhP5zXTi5dc1/YZie5wi9Zf3rNTfH1KuIAWJoOQgRxVoznidBUT0JGPqw07UVcW/DNoQBYuk7IEQUc/V/MhElV4ZYQ50bQHsu1TUk4JqmpmIErAMhsrLW9mHBAhDyDPmvqafvdZgYA14GFCvgZuATXSJe4O2wigooplfzPO+zgHK9t9VuV6/CSQ0eUzED/hf4RDFYr1cKoZDOO/SuI5/oOeUjG+wnU71CBoidI0DIs+6Kxfqcj6DMChAiZ1fIrw3dAgYIsrNCAo06K2phLoroXbk69vPJqloobEo0ngEC7TpfsFGumKz2XcAooCsMugXZJ3pflX1NtvGhWQ8DiKW9Qcj7txSb1V0pZXDdXOaT16hQ1ldl6+FB06JwBhRTQLHlk2refINWM0DI9zk+VzhbNkAnGSD+PuvLjihGy/+IDwOvDlBubSc9Z0aXxgAxuCYgDleXppAGQqF5wHcj2UvUsa+eluqZ7g2mGAOKNZcoVk8shR0Gmgo02eeT80pRyAbpPAME4hJfMFKumC3+3c0McmmAMndSp7qrB50PmW4RoFgDijmfXFooM4yu3dmrHi30oMuxhSpinRsDAwwo5oDvISvFbnGH/XR+FfDJdwd0t5/GQCkMEJght8YXc8cvg+tFX1s82fEc5e8rhQ0bxBgYYCCK0Wc9MaoYzv9FhHQa8nSX3Ws14DT7WS4DxOliT4KoeHmuWtHhPuBF9eyQjbkOap0ZAykZIEbvcsSpivSIbn63PtHZ36hXj5ya0h5rZgzkygBx+klPrKr4klwGpSM9zfWUenTIvbkMZp0YAzkxQKz65uoU09mfaqUTfULLJ2fmZJd1YwzkwgABe4YvaCm/INNgdKBZ80c9Az1EeX2e3spksTVuCwOKSaBP9blEsZ1+dp3Gp7l6j8rObQupZke7GCA+9WZPn5yW2mp6Xu/p/QnK2/Uq+tRsWcO6MaDYBIpRl6xPpTc97g/ecPVM2cWpOrdGxkBJDBCjyzwxrBjfP7E6NFrq6Xgr5Xsn7tgaGAMlMqAYBb47QJbGqeQ6ufadW/xsZGRkR1zHtt0YqAMDUYz+zKOLL9YnNyfj5gLfA1EnTW5lv4yBejJALM8HLlGsHz5M+7g9iL654Hqe43Ey024tGcaobasdA8Tq3Sj1uEMxxfoXhpW7EmRY/d62db0VWxoDDWHAF7NhH+JhV5N6d9QQokzNDjJAXKc6bRi2B/Hdsn4Xu6wnOsixmdxgBojZUdTf4DFh8WD5sAQ5ZbDSwO/rB37bzw4zwH9mPYb9cfCXDaDBd5i1yGkDRuoTBq6rVzsoTz6p4hzVCpvIAHHwHvBvA/Hye34fXld70G06UAzHiWL/oFj9KfQ9jXVHbGMr6AwDxIm+1fE7MEweYeN76koGuimJXTLpMGuPAUPcu5gpU24bqG8/O8YAkaWPH/0SnBxj+gfZHnZFKKaDgjff7ul/Ug5YgnjYsuIJBgKSo1f5hN5KDZe+f/KTEmSX/hg/27Xfoex1MG1XA1vpFAP43nVYNRg6K+tKjmIYbB9UeOD37J7+/XuQhb2NMcsNXCp7M6bMNreYAYLHd1jVb/1b/Ph5/4Y6rUcxfJdHp1250J8gw3ctEz35jt0matpaaxhImByyewVBeH/NCUh+mAURTw3sZgZ/zqu50aZezgwoOUDc1arB+NDvb+asQiHdoae+TuCSpyYNTM2DXLUp2wamTmpkP1rNAP5uZXLIaYrlKKZZxMrEfAhVTomt9m7Bza2OBjNuEgO4PGlyfGNSBw34gY03e2J+/I6S3jnIcR6bHvSUW3FLGFByYIprnmPQ0m9xznHV4MYG/PbF9HhOhCbIIw0w2FTMyEDK5KjtJV0PHb6YnthpQMwfPLubuFlTjw5W3BQGlBygdSfkcfxj68nAJX/Y1ZZavo/iHLKrsq20jgH8nzQ5vtV0ErD5EFd2KCfGbWRFtyu7ZFvTyTD94xnA8Z1Ljh4b2O7bMRygS14nuLKDsv/pdWjLdjGAbzubHPKkYtsT+yfoJH2ux+2+kxlPcyuuIwNKDvRKcrXqaq5W/UMdbcmgky+25ypBDvMM4OvE09yK68ZAiuTQpdy2JYfc4ovtw5QgvhPwR+vmYNMnPQMpk6Opl3J9RPli+xAlyAxPL5s85VbcEAZSJIcOq9qaHPKaL7ZnhCTIlob439R0MJAyOdp4WNXPki+2xxNkZn+LIeubh2yzTQ1iwJIj1lm+2J6pS10PAZdk/45brH5WUDQDOLbTl3Jd/MKNvr/pkoeUIM84amx3DWBl9WYAvyZNjm/W26L8tYMj1+O3zyhBNjkSZGv+KlmPZTCQIjkaf/tIGl7hSd+5iZNNSpBX4krZ/kKaQa1NtQzgt6R7jk4mh7ykGHfE/yuqoLeVxMnkRw+r9buNHsAAjrTkCOCpVwW+XI+av64E2RmXHWx/rNeRLevPAP6y5EjoJsW4I/53WoIkJLSu1S050nkmJEHsECsdt7VpZcmR3hVw5z3Ecp2kv5h+aGtZBgOWHNlYhr8XQZyMn6TbZd5sHFfWGq/aOUdG9uHQe5n36bj0YbtNFGZ0QFHNLTnyYVYx7oj/p3WS3rpbTbBpDvgYaOXHfrAr6Z6jczPkIekDj0G3mmygokt8z4uE6FJKHYw4AtzRZ8zbrF8LavtBl6TEYIslR1LSYurD5aHAJRu0B7nRVYOyY2L6r9Vm9NQnwR6NseU2tu9bK4VTKIMNSZOjszPkIfTC5zEx8dLbfKOeB/HeEx8yWA3qnIcOR8XosZDtN2F1Y5ME3ZM+Q97Wx2RjXJxqs+9hwS0hCTIr1dDlNzreM2RjkyRFcrT9SUCPq4OLfbG9WQnim+vQN+eaID47ZEPjkiRlcrT9ScC84tEX25uUIE96RjvaU16X4v9CkZ0ByjQmSSw5AryZrYovtp/USXprXhyHLVeAUKn1iTtG2Al5tuD3toZj74vjlCCtevUo9vwzCJVaJgnKW3J4wzt7BXje5gmUA8ZHoZLvHaWNmQuRQdjT2CRBd0uO7LHv7QGew15eHQVU6z5/0MQkseTwxnVuFeD6ZOCSSZ8/+IGrJmXLctOsxI7QuzF7EnS1PUe5sbHME/M/kDq6iiXxfbbXd7b/bi81+8tbAf8elf4lUK3Krm4pOdAxyYuk/6ml78oNdFUu1XwxPZETOKjVH/HEvtruSZQc4HcgVOz2kRzyA7KDPuI5PhSVW/8ZaGysXZKgU9LkuDqH2Oh8F/A+FfiuYB00iSgauB49pHjsryY1aOAPbKhNkqBL0uSwPUdOMQf384BLntxtKGr/0NWCsst3a9TADdhReZKgQ9LksD1HjrEG/74J5fET9ElD0ugc4JJbJjVo8A+MrCxJGNuSo+LYwQe3ugKdsnN2U5GNsz2N9GjitN0aNnQDtpSeJIxpyVFxvCiGgetNPhSP/cVQNSmIe+BIjSR/PbRhQzdiT2lJwliWHDWIE8UwcEn8Z9lo9e+ulpRdVQMbc1UBmwpPEsaw5MjVa+k7wxf/CFyyKrZ3Wi12taTs97GNG1yAXYUlCX1bctQoNvBH/zsL+LmbLI5Vl6qaD3lntyYTG3awOj22gwYXYFfuSUKflhw1ign8sT9QDMeJYn/y/Meg/lS4L651tH3pYJu2/Ma+3JKEviw5ahYY+GRpFMNxi/u8KtNSr8lxyZ3eThpcAcMzJwl9WHLUMAbwy52uwKbsWq/aVJrv6US7obnejhpcAftSJwltLTlq6Hv8cjhwnT5QPDY/SHUqur6ZoI7a/O3scY6wMXGS0MaSIyjCyq+kmAUuCf8WDr3k11n5XOQ2IjwkTZIkd+Xa7SO5ecrfEb7M758+nc0F+eyO/LrXukbCJKF6kFhylOh1PHKSxyuK9WSnDTTwndDET6iUaHwZQ8FFkj2JxxdjlhxlOK1vDByyyuOUO/qqh63Soe+SmL6rsHdYb82vha15JIklR8mhoBgFrm+AUDyWfOqCRtPBG2rtkItLtrfS4eAhS5JYclTgPXx2sSN+VaQYTzf5TcP16sEhT1C2ZwV2VzYk9qZJEkuOCjym2ASKUZesT60avZ7m6jkq2/3e+dQjNqMhdidJEkuOityKn84NiN/TUqtH53p213cL/IPU6b0dJfVYTWuIzSFJYslRkWMVk+Ah4BLFdrbYpYMLXCNEZWdWxEOlw2L71Q5uvlGpch0fHL+c5fBNr+iCzDTRk77j5nuhwz2ZB2poB3BzMtBn7J4Bz4FbwKKGmtMatfHBvcAlium9cjGYji5xjRSVfTKXwawTYyAjA8TjqQHxeknGYSaaM9g+wPXBdemzcaKFrRkD1TFALN6tgHTIC5Ttk6uGdLjcMWCvKP5prFy1sc6MgeEMEIhn94LRsVw+vHWGrQy2H9jiGFRFz4L9MgxjTY2B1AwQe+8DOg90iWK4mBil45WukaOy76S20BoaAxkYIP6+GxCfxT2qweD6GpXvYztvUeeYDHZaU2MgMQPE3LFAsecSxe67X41KPEJgAwa41KVBVKY3R4wEdmnVjIFMDCjWgC61++TSTAOFNEYDza7f49OE8iUh/VkdYyArA8TaeQHxqJidmnWsoPYMdCJ4x6PUJsqL3Z0FaWuV2syAYgy85IlFxeq8UnlgwNUepVS8plSlbLDOMUCMrQ2Iw9WlE4NSM8DmAOU+W7pyNmAnGCD2PhcQf4rRGZUQwsAXBij4GnWOqkRBG7S1DCimgGLLJxdWRgKa6erBRp+GlOvGsc48nluZQzoyMLGkW5/+CHyi2Kz2aioKHA92+jSl/LqO+M/MLJgBYmlVQLwpJo8vWJWw7lFkRYDCqnJWWI9WyxgYzgAxFHKvlWLtyuE9VLAVZfT0lp6D8Im+LHpEBSrakC1ggNg5EoScdygWsz0pmDdfKHQweB74RBM27817fOuv3QwoZoDvISjFnmLw4FqygWILwNvAJ7+iQj5Pc9WSCVMqTwYUK+DXvqCiXOcdC/IcO/e+UDDkjl/Zug5Ue4Uhd+utw7wZUIyAG0CIFHenbl6GYYXOR34bYg117Nb4vIhvaT/EyLWBsaSYq9d5R5xPUHQW0GONIfK1uH5se7cZIHi+HhJA1FGszWoUWyi8EPjuz6fK+E2Pdudvo7xbvLLExfkKjgBRjC0sXqMCRkDxc4Dvrl9xICNPLUAF67KBDBALp0cxwcIpiq1mv9kTAy5zmjhR+Aarn2qgP03lHBkgBj4NFAshclmOQ1fXFZZeE2ItdXSZLvvb7qoz1UbOwAC+vyiKARZeuSbDUPVqiqm6VPcjr8kTFa6olwWmTdEM4PorJ9zvXVMstWuKAIP2BDd5TZ+o8D1W20VC0VHWwP7lY/D9Cbd71xRD7fzkBobtC0Juj++x9GNWbMa9gYEfojK+nQZ+0nN2wFKxs29I342tg4EHgvsDyOhV+Q0rxbzoq7EsNl9x+RTc2nNywFIxc2DzLQ+wQIaCJHuSB6j/4YCurUoDGMCXHwF/AqGiWOlGcvT8h8E63EpyTrKd+jah2COwoUt8qFf0yJehohhp92FVnC8xXCfuSa5uidQfgm4SFkdkA7bjM92untTXqt/OE/JQn0GArmKEzpNQdVy0e/5o6BhWr1oG8NUxQJ/qSyKKCbuK2XMdZGjGPeS2lB7J2k2f32tvy3oygI/05pvXe04LWCoG2jFDnrdLIEb3bum+rCTyUyofkrcu1l82BvDJoWB9EkdSV75v9r1V2Wjzt4agRSD0Vnmqjouedf9bUM67V/1mdLaGfAC+DEKeHafaLpHPF3aWuCSGQ5SeJwl96GoXw6zomeX5ScayuvkxAPcngZD3VVFtksjXzXqeIz/a0vUEYXoycSUIecadartEx7BrQDWvm0xnbqNbwfVMsBYkOYek+rhv5eNmPAlYRy9Bnl4E8TxIKnon61Jg5BfkWHELlgF91iypyKcLClKtW91CpF4pFPLerWFOepiNS0C3r6fnGDLiMuJU3KYR+bKer+bJkadSu4JQ/bdaAXaCNDJKoy8Ce0dwSs+JO/AlMArSiHwnH9pePaUPvM0gV+8C1r05aUVfQf0KsJfXedl+t4K4Al8FaQ51aTYu8lk93pUbaHdjq0G0Zt81AaXzjLTyMg31kI6dzMdEAtzo5Fsciau0Ih/JVzYrHsNzYZshfQZYDZJePaHJLnmTtRvBZ8C0wpRtSMdwoMOoM4A4ETdpRT6Rb+wfUNW+xwnzQMiHRanmlK2UrgKdm0uRzZHt4iCryBcnVh0XNn4fAzhEM7j6RPWrIA95jE50jf7IvmFatSrbIhtlax4i7uUDu6OhrpGCc/TV06tAmmvzNBsqo2zVRNjnwQfqartPL+ke2SBbRkFeIq71z8S+auxzQl3KcdZ+YDlIel8XTbzyEDWuA2eCmXWxeVAP6RbpKF3TzlnQNFbErThu7SPRrb+ygPP2IXAuAsvBnMEgyuH3GH08Ah6OlrvWR0ZGtubQv7cLbNSJ8NED+FD0uwgfP03f/wrWYOOfWbZWiiCvlmQRRHo7im6lvhyU9dXdzYylhBEeBy+DLUDbtXwN7IjwJktBoqtpgiY1hfcDJYH2VloeBHRu1EuKsvZijzHmt8E6EuMtlq2XziRIz5Mkik4gPwHOBacD7WFM4hnQHuIX4HpwM4nxdnzV9pV0LkH6XUiy7M9vfVhUyfIx0Gk+sL8nOmy8Cygp/pOkeLVX0LWlBUTkcZJlLqs6BBNae2k3MjduocPAdeAGkuKJuEpd2m4JMsTbJMt8Np8NTgF6OURbedKe4gFwG1hPUmxkadLHQFsd32ditlWSRSfEC8GiCGWd4GdTPL61TrSVEMLtJIUuHJjEMGAJEkNM3GYSZjZl/QkzJ65uTbbrkmx/QjxbE70aoYYlSEY3RXuY4+imh2NZ1znM9IxdJ22+jQY6h7gf3NeD7SFgIoNYgmQgz9WUxNFtF4eBudHyEJaawxB68xmage6f89C6RPMhmh/pzY38H+v98ydafxE8CUa1JBFeYWmSMwP/D9ulVgFLdbgRAAAAAElFTkSuQmCC",
  loading: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAAn1BMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8Kd3m4AAAANHRSTlMA6AN+QRH69xUI7Z7x2sWzcWYvphvj4MxiXVIiGAuH08K9ibepmI+Oc2tKHQ+helY5NykfkF5N9AAABmhJREFUeNrdnWlT4kAQhjt3CARIwg1yH3Lpqv3/f9tabsYJMUGCsM6b56NVVjGV6WP6pLvTijTb8bS2X29U581BaBEmLY9T1LrVpukSGhFn06n2W4SExvn4q2ecL6PxeSbrPwRBxN/iG0NSHyHs55kGB1KdVqTxBTjLnU6qo1csdx+ag8CIujXOxe+pf5QEIzPYNDo5OnlbITD2/WObM9AeHwiOYbDMEB/PgHRiwo3GaWpbKFkR6LvI4RTdF4Lk0JtyihXk/Xrnbe2kRKVHoLjjlImphwSKZXicxH4iVB4eNU6ywPHy01SME1nRTIJluOAEtgFpU/4xaHOC2YhgeRjbJble9Dplid0nXHSDEzQJGFNjyZyAGc1YUgVWXqfXqwH3dsy7XnVUf/iD1oQ/mUCfxKonvgn07ao0EnKCLPGkVxO6i6AZl8SeEDVLYuNPToLsd53cLhvZF35HSrwG/D55R5daeAathKkiLaNB0FiTsohJS/sUE9wo0QcmCxaEjcEC3BjkB/rsU0xg48L/GH2KSZ2wkWICm3VIi4kH/V4k0qccsyJsXm2OAc0zfnWEu9g+Fz20OWZL2Aw4pgYu77QoiRtMQ0eoYMC6lWxj8kjYVDThz0PHHt95LIvievBEpRq4LSGjLL6jJepWfPRP8umo7AgbV9iSJYGzFvXC6lc+n+eNYwICR7ywpgROj2MQOgTOcXBK4gNTJEwJgbPjGJBOmlx04QOvCZyNKIkgcEKOAc8yyEa0ZwJnWZKgIwVlUcBDjsHqMc2gXY5yCKJjOaqGiPoiBkHg7EtjSUQ/I3gJAVGjHGVcRJuySLswiV0CxxQ5HwJnxDHoySsSoVPwkg6iLv9jQOBEZdG/Rjkqm4mCshgSkXRvEDhmSeq3KCzLa1c48u2PASxaBPvodUXGPR6J46GexBLVHMKiRIRJRWTgSBOfBhNd1M+SqKwDzVfLg4i8D2h5irxaHrZDL4Vdww6oSPUroo57gkQaRB/7iSVdlDp2iEs6jQ3st6J046vYJR3yYTXHrh+QT90mQztbMvgwwA46ynBQiB10lAE6i2MgW2CTIdMasiFJBrG7yPo3mVYQhmRDgCQTPU3kEFcy9WYip3iTyVCXcR350/R0B7cOIlkwIKX9SHDIEo7ksdoEx2lRTQu2Ejhd5uSjmsR04dkKtYMhXQr4zKBh03RxpsuYkZSv5bITTHfrawHzWtwtqEh2Rkn5H8jOq6wifx8xApHVdmEAdl5lNsIMARstZWtSVufVjGDIbhYLOOaNQMhp3zs4aN0xeQ2VS/F3kMyVbHHNU8pjgiC36Vj3oWZ0nGkD70HN6DjTmK93gGZ0nB2VsAWa0SGHV2DP6Pjmpz7CSIkc8HL+4jmKh1O+HbljgIxBlEOQ8pUzQtL9+7FUUnG1FVbBlwwK07sAjsr8ktFtLxxjv5KiXDhMb8UxU0UDKpeON7Q8xY3JxQMne8wqp6sLjACtqzxEu8hQ1tBWd4h2sTG5T+oO0S44uHihqpgUHSXtyiHaSpX+Fx/ubdoqLmG5Zty6oeASlqsG4Osz5ZawXLmSYKSptoSl8JIIKSZKOcLXr+3oK7WEJblIBXmdzM9+y5xVuV0/XTZ0VGNlXHL90/FKjafCyrhbLOSq1H9/ZdxtVqRZyZVxLSqKQkvrrPoPdpAqtUYweUO50Ipb1RY76sffWXGbXrV51G8SECt+vVRcftrkotdL1XW0fZsl01f6BoUXBJ98ZXv8QLmovrL5RO64PaAc1F+irRs2J1gMKQuIteYn14sdI0etAyyadxecRHtMiQrQ6v8nm5N4hkU3xTI8TmI/0Z0I63xCbezSzXDHNT6hHtL96Hl8grN+o5vwtnb4BK9Hd8VacYpZ70A/5NCbcYqVRffmpcspnGin09Xou8jhFN0X+g/o2xqn0TbhlWK30ThNbavT3ZHqJY22DIYFTV+wFKcoqAzvpPAl7WN/Txex7x/bLMk1T/ensu1wJp3GJjBHlMvIDDaNvP/dVuj/o/d8zqXWjYxgYIZ716roesVy96E5CIyoW+Nc/J5Ov4O+Wzp8I5zlTqdf5BBM+QZMAwXaC4aGzz/CN5SpdPuznvCVTNaKLatwn1c+F8RfPatZwd7qVzt8IZ1qX6nk9xdcs1kVOjZPM1ebpppf4itWOGjOq42639Y8x7YdT2v79UZ13hyEFt2Fv6Loy9OZgJFyAAAAAElFTkSuQmCC"
};

// src/components/toast/index.tsx
function AtToast({
  duration = 3e3,
  isOpened = false,
  customStyle,
  text,
  icon,
  status,
  image,
  hasMask,
  className,
  onClick,
  onClose
}) {
  const [_isOpened, setIsOpened] = useState8(isOpened);
  const timerRef = useRef8(null);
  const isOpenedRef = useRef8(_isOpened);
  isOpenedRef.current = _isOpened;
  const clearTimmer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const handleClose = (event) => {
    if (typeof onClose === "function") {
      onClose(event);
    }
  };
  const close = () => {
    if (isOpenedRef.current) {
      setIsOpened(false);
      handleClose();
      clearTimmer();
    }
  };
  const makeTimer = (timerDuration) => {
    if (timerDuration === 0) {
      return;
    }
    timerRef.current = setTimeout(() => {
      close();
    }, +timerDuration);
  };
  useEffect8(() => {
    if (isOpened) {
      makeTimer(duration || 0);
      timerRef.current = null;
    }
  }, []);
  const isMountRef = useRef8(true);
  useEffect8(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      return;
    }
    if (!isOpened) {
      close();
      return;
    }
    if (!isOpenedRef.current) {
      setIsOpened(true);
    } else {
      clearTimmer();
    }
    makeTimer(duration || 0);
  }, [isOpened, duration]);
  const handleClick = (event) => {
    if (status === "loading") {
      return;
    }
    if (onClick) {
      return onClick(event);
    }
    close();
  };
  const realImg = image || img_default[status] || null;
  const isRenderIcon = !!(icon && !(image || img_default[status]));
  const bodyClass = classNames39("toast-body", {
    "at-toast__body--custom-image": image,
    "toast-body--text": !realImg && !icon,
    [`at-toast__body--${status}`]: !!status
  });
  const iconClass = classNames39("at-icon", {
    [`at-icon-${icon}`]: icon
  });
  return _isOpened ? /* @__PURE__ */ React41.createElement(View37, { className: classNames39("at-toast", className) }, hasMask && /* @__PURE__ */ React41.createElement(View37, { className: "at-toast__overlay" }), /* @__PURE__ */ React41.createElement(View37, { className: bodyClass, style: customStyle, onClick: handleClick }, /* @__PURE__ */ React41.createElement(View37, { className: "toast-body-content" }, realImg ? /* @__PURE__ */ React41.createElement(View37, { className: "toast-body-content__img" }, /* @__PURE__ */ React41.createElement(
    Image6,
    {
      className: "toast-body-content__img-item",
      src: realImg,
      mode: "scaleToFill"
    }
  )) : null, isRenderIcon && /* @__PURE__ */ React41.createElement(View37, { className: "toast-body-content__icon" }, /* @__PURE__ */ React41.createElement(Text20, { className: iconClass })), text && /* @__PURE__ */ React41.createElement(View37, { className: "toast-body-content__info" }, /* @__PURE__ */ React41.createElement(Text20, null, text))))) : null;
}
AtToast.propTypes = {
  text: PropTypes36.string,
  icon: PropTypes36.string,
  hasMask: PropTypes36.bool,
  image: PropTypes36.string,
  isOpened: PropTypes36.bool,
  duration: PropTypes36.number,
  status: PropTypes36.oneOf(["", "error", "loading", "success"]),
  onClick: PropTypes36.func,
  onClose: PropTypes36.func
};
var toast_default = AtToast;

// src/components/accordion/index.tsx
import classNames40 from "classnames";
import PropTypes37 from "prop-types";
import React42, { useLayoutEffect, useRef as useRef9, useState as useState9 } from "react";
import { Text as Text21, View as View38 } from "@tarojs/components";
function AtAccordion({
  open = false,
  customStyle = "",
  className = "",
  title = "",
  note = "",
  icon = { value: "" },
  hasBorder = true,
  isAnimation = true,
  children,
  onClick
}) {
  const isCompletedRef = useRef9(true);
  const [componentId] = useState9(() => uuid());
  const [wrapperHeight, setWrapperHeight] = useState9(null);
  const [startOpen, setStartOpen] = useState9(false);
  const [, setRenderEpoch] = useState9(0);
  const prevOpenRef = useRef9(open);
  const toggleWithAnimation = (wasOpen) => {
    if (!isCompletedRef.current || !isAnimation) return;
    isCompletedRef.current = false;
    delayQuerySelector(`#at-accordion__body-${componentId}`, 0).then((rect) => {
      const height = parseInt(rect[0].height.toString()) || 0;
      const startHeight = wasOpen ? height : 0;
      const endHeight = wasOpen ? 0 : height;
      setStartOpen(false);
      setWrapperHeight(startHeight);
      setTimeout(() => {
        setWrapperHeight(endHeight);
        setTimeout(() => {
          isCompletedRef.current = true;
          setWrapperHeight(null);
          setRenderEpoch((epoch) => epoch + 1);
        }, 700);
      }, 100);
    });
  };
  useLayoutEffect(() => {
    if (prevOpenRef.current !== open) {
      setStartOpen(!!open && !prevOpenRef.current && !!isAnimation);
      toggleWithAnimation(prevOpenRef.current);
      prevOpenRef.current = open;
    }
  }, [open, isAnimation]);
  const handleClick = (event) => {
    if (!isCompletedRef.current) return;
    onClick && onClick(!open, event);
  };
  const rootCls = classNames40("at-accordion", className);
  const prefixClass = icon && icon.prefixClass || "at-icon";
  const iconCls = classNames40({
    [prefixClass]: true,
    [`${prefixClass}-${icon && icon.value}`]: icon && icon.value,
    "at-accordion__icon": true
  });
  const headerCls = classNames40("at-accordion__header", {
    "at-accordion__header--noborder": !hasBorder
  });
  const arrowCls = classNames40("at-accordion__arrow", {
    "at-accordion__arrow--folded": !!open
  });
  const contentCls = classNames40("at-accordion__content", {
    "at-accordion__content--inactive": !open && isCompletedRef.current || startOpen
  });
  const iconStyle = {
    color: icon && icon.color || "",
    fontSize: icon && `${icon.size}px` || ""
  };
  const contentStyle = {};
  if (!isCompletedRef.current && wrapperHeight !== null) {
    contentStyle.height = `${wrapperHeight}px`;
  }
  return /* @__PURE__ */ React42.createElement(View38, { className: rootCls, style: customStyle }, /* @__PURE__ */ React42.createElement(View38, { className: headerCls, onClick: handleClick }, icon && icon.value && /* @__PURE__ */ React42.createElement(Text21, { className: iconCls, style: iconStyle }), /* @__PURE__ */ React42.createElement(View38, { className: "at-accordion__info" }, /* @__PURE__ */ React42.createElement(View38, { className: "at-accordion__info__title" }, title), /* @__PURE__ */ React42.createElement(View38, { className: "at-accordion__info__note" }, note)), /* @__PURE__ */ React42.createElement(View38, { className: arrowCls }, /* @__PURE__ */ React42.createElement(Text21, { className: "at-icon at-icon-chevron-down" }))), /* @__PURE__ */ React42.createElement(View38, { style: contentStyle, className: contentCls }, /* @__PURE__ */ React42.createElement(
    View38,
    {
      id: `at-accordion__body-${componentId}`,
      className: "at-accordion__body"
    },
    children
  )));
}
AtAccordion.propTypes = {
  customStyle: PropTypes37.oneOfType([PropTypes37.object, PropTypes37.string]),
  className: PropTypes37.oneOfType([PropTypes37.array, PropTypes37.string]),
  open: PropTypes37.bool,
  isAnimation: PropTypes37.bool,
  title: PropTypes37.string,
  note: PropTypes37.string,
  icon: PropTypes37.object,
  hasBorder: PropTypes37.bool,
  onClick: PropTypes37.func
};
var accordion_default = AtAccordion;

// src/components/slider/index.tsx
import classNames41 from "classnames";
import PropTypes38 from "prop-types";
import React43, { useEffect as useEffect9, useState as useState10 } from "react";
import { Slider, View as View39 } from "@tarojs/components";
function clampNumber(value, lower, upper) {
  return Math.max(lower, Math.min(upper, value));
}
function AtSlider({
  customStyle = "",
  className = "",
  min = 0,
  max = 100,
  step = 1,
  value = 0,
  disabled = false,
  activeColor = "#6190e8",
  backgroundColor = "#e9e9e9",
  blockSize = 28,
  blockColor = "#ffffff",
  showValue = false,
  onChange,
  onChanging
}) {
  const [_value, setValue] = useState10(() => clampNumber(value, min, max));
  useEffect9(() => {
    setValue(clampNumber(value, min, max));
  }, [value, min, max]);
  const handleChanging = (e) => {
    const { value: detailValue } = e.detail;
    if (detailValue !== _value) {
      setValue(detailValue);
    }
    onChanging && onChanging(detailValue);
  };
  const handleChange = (e) => {
    const { value: detailValue } = e.detail;
    setValue(detailValue);
    onChange && onChange(detailValue);
  };
  return /* @__PURE__ */ React43.createElement(
    View39,
    {
      className: classNames41(
        {
          "at-slider": true,
          "at-slider--disabled": disabled
        },
        className
      ),
      style: customStyle
    },
    /* @__PURE__ */ React43.createElement(View39, { className: "at-slider__inner" }, /* @__PURE__ */ React43.createElement(
      Slider,
      {
        min,
        max,
        step,
        value: _value,
        disabled,
        activeColor,
        backgroundColor,
        blockSize,
        blockColor,
        onChanging: handleChanging,
        onChange: handleChange
      }
    )),
    showValue && /* @__PURE__ */ React43.createElement(View39, { className: "at-slider__text" }, `${_value}`)
  );
}
AtSlider.propTypes = {
  customStyle: PropTypes38.oneOfType([PropTypes38.object, PropTypes38.string]),
  className: PropTypes38.oneOfType([PropTypes38.array, PropTypes38.string]),
  min: PropTypes38.number,
  max: PropTypes38.number,
  step: PropTypes38.number,
  value: PropTypes38.number,
  disabled: PropTypes38.bool,
  activeColor: PropTypes38.string,
  backgroundColor: PropTypes38.string,
  blockSize: PropTypes38.number,
  blockColor: PropTypes38.string,
  showValue: PropTypes38.bool,
  onChange: PropTypes38.func,
  onChanging: PropTypes38.func
};
var slider_default = AtSlider;

// src/components/swipe-action/index.tsx
import classNames43 from "classnames";
import PropTypes39 from "prop-types";
import React45, {
  forwardRef,
  useCallback as useCallback2,
  useEffect as useEffect10,
  useImperativeHandle,
  useRef as useRef10,
  useState as useState11
} from "react";
import Taro8 from "@tarojs/taro";
import { Text as Text22, View as View41, MovableArea, MovableView } from "@tarojs/components";

// src/components/swipe-action/options/index.tsx
import classNames42 from "classnames";
import React44 from "react";
import { View as View40 } from "@tarojs/components";
function AtSwipeActionOptions({
  className,
  componentId,
  customStyle,
  children
}) {
  const rootClass = classNames42("at-swipe-action__options", className);
  return /* @__PURE__ */ React44.createElement(
    View40,
    {
      id: `swipeActionOptions-${componentId}`,
      className: rootClass,
      style: customStyle
    },
    children
  );
}
var options_default = AtSwipeActionOptions;

// src/components/swipe-action/index.tsx
var AtSwipeAction = forwardRef(
  function AtSwipeAction2({
    options = [],
    isOpened = false,
    disabled = false,
    autoClose = false,
    className,
    children,
    onClick,
    onOpened,
    onClosed
  }, ref) {
    const [componentId] = useState11(() => uuid());
    const [offsetSize, setOffsetSize] = useState11(0);
    const [_isOpened, setIsOpened] = useState11(!!isOpened);
    const [eleWidth, setEleWidth] = useState11(0);
    const [maxOffsetSize, setMaxOffsetSize] = useState11(0);
    const moveXRef = useRef10(offsetSize);
    const getMaxOffsetSize = useCallback2(async () => {
      const actionOptionsRect = await delayGetClientRect({
        selectorStr: `#swipeActionOptions-${componentId}`
      });
      setMaxOffsetSize(actionOptionsRect[0].width);
    }, [componentId]);
    const getAreaWidth = useCallback2(async () => {
      const systemInfo = await Taro8.getSystemInfo();
      setEleWidth(systemInfo.windowWidth);
    }, []);
    const _reset = useCallback2(
      (opened) => {
        if (opened) {
          if (process.env.TARO_ENV === "jd") {
            setIsOpened(true);
            setOffsetSize(-maxOffsetSize + 0.01);
          } else {
            setIsOpened(true);
            setOffsetSize(-maxOffsetSize);
          }
        } else {
          const currentMoveX = moveXRef.current;
          setIsOpened(false);
          setOffsetSize(currentMoveX);
          setTimeout(() => {
            setOffsetSize(0);
          }, 0);
        }
      },
      [maxOffsetSize]
    );
    useEffect10(() => {
      getAreaWidth();
    }, [getAreaWidth]);
    useEffect10(() => {
      if (eleWidth > 0) {
        getMaxOffsetSize();
      }
    }, [eleWidth, getMaxOffsetSize]);
    const isOpenedPropRef = useRef10(isOpened);
    useEffect10(() => {
      if (isOpenedPropRef.current === isOpened) return;
      isOpenedPropRef.current = isOpened;
      if (isOpened !== _isOpened) {
        moveXRef.current = isOpened ? 0 : maxOffsetSize;
        _reset(!!isOpened);
      }
    }, [isOpened, _isOpened, maxOffsetSize, _reset]);
    const handleOpened = (event) => {
      if (typeof onOpened === "function") {
        onOpened(event);
      }
    };
    const handleClosed = (event) => {
      if (typeof onClosed === "function") {
        onClosed(event);
      }
    };
    const handleClick = (item, index, event) => {
      if (typeof onClick === "function") {
        onClick(item, index, event);
      }
      if (autoClose) {
        _reset(false);
        handleClosed(event);
      }
    };
    const onTouchEnd = (e) => {
      if (Math.abs(moveXRef.current) < maxOffsetSize / 2) {
        _reset(false);
        handleClosed(e);
      } else {
        _reset(true);
        handleOpened(e);
      }
    };
    const onChange = (e) => {
      moveXRef.current = e.detail.x;
    };
    const stateRef = useRef10({
      componentId,
      offsetSize,
      _isOpened,
      needAnimation: false,
      eleWidth,
      maxOffsetSize
    });
    stateRef.current = {
      componentId,
      offsetSize,
      _isOpened,
      needAnimation: false,
      eleWidth,
      maxOffsetSize
    };
    useImperativeHandle(
      ref,
      () => ({
        get state() {
          return stateRef.current;
        },
        onChange,
        onTouchEnd
      }),
      [onChange, onTouchEnd]
    );
    const rootClass = classNames43("at-swipe-action", className);
    return /* @__PURE__ */ React45.createElement(
      View41,
      {
        id: `swipeAction-${componentId}`,
        className: rootClass,
        style: {
          width: `${eleWidth}px`
        }
      },
      /* @__PURE__ */ React45.createElement(
        MovableArea,
        {
          className: "at-swipe-action__area",
          style: {
            width: `${eleWidth}px`
          }
        },
        /* @__PURE__ */ React45.createElement(
          MovableView,
          {
            className: "at-swipe-action__content",
            direction: "horizontal",
            damping: 50,
            x: offsetSize,
            onTouchEnd,
            onChange,
            disabled,
            style: {
              width: `${eleWidth + maxOffsetSize}px`
            }
          },
          children,
          Array.isArray(options) && options.length > 0 ? /* @__PURE__ */ React45.createElement(
            options_default,
            {
              options,
              componentId,
              customStyle: {
                opacity: maxOffsetSize ? 1 : 0
              }
            },
            options.map((item, key) => /* @__PURE__ */ React45.createElement(
              View41,
              {
                key: `${item.text}-${key}`,
                style: item.style,
                onClick: (e) => handleClick(item, key, e),
                className: classNames43(
                  "at-swipe-action__option",
                  item.className
                )
              },
              /* @__PURE__ */ React45.createElement(Text22, { className: "option__text" }, item.text)
            ))
          ) : null
        )
      )
    );
  }
);
AtSwipeAction.propTypes = {
  isOpened: PropTypes39.bool,
  disabled: PropTypes39.bool,
  autoClose: PropTypes39.bool,
  options: PropTypes39.arrayOf(
    PropTypes39.shape({
      text: PropTypes39.string,
      style: PropTypes39.oneOfType([PropTypes39.object, PropTypes39.string]),
      className: PropTypes39.oneOfType([
        PropTypes39.object,
        PropTypes39.string,
        PropTypes39.array
      ])
    })
  ),
  onClick: PropTypes39.func,
  onOpened: PropTypes39.func,
  onClosed: PropTypes39.func
};
var swipe_action_default = AtSwipeAction;

// src/components/search-bar/index.tsx
import classNames44 from "classnames";
import PropTypes40 from "prop-types";
import React46, { useEffect as useEffect11, useState as useState12 } from "react";
import { Input as Input3, Text as Text23, View as View42 } from "@tarojs/components";
function AtSearchBar({
  value = "",
  placeholder,
  maxLength = 140,
  fixed = false,
  focus = false,
  disabled = false,
  showActionButton = false,
  actionName,
  inputType = "text",
  className,
  customStyle,
  enableNative = true,
  onChange,
  onFocus,
  onBlur,
  onConfirm,
  onActionClick,
  onClear
}) {
  const locale = useComponentLocale("SearchBar");
  const resolvedPlaceholder = placeholder != null ? placeholder : locale.placeholder;
  const resolvedActionName = actionName != null ? actionName : locale.actionName;
  const [isFocus, setIsFocus] = useState12(!!focus);
  useEffect11(() => {
    setIsFocus(!!focus);
  }, [focus]);
  const handleFocus = (event) => {
    setIsFocus(true);
    onFocus && onFocus(event);
  };
  const handleBlur = (event) => {
    setIsFocus(false);
    onBlur && onBlur(event);
  };
  const handleChange = (e) => {
    onChange && onChange(e.detail.value, e);
  };
  const handleClear = (event) => {
    if (onClear) {
      onClear(event);
    } else {
      onChange && onChange("", event);
    }
  };
  const handleConfirm = (event) => {
    onConfirm && onConfirm(event);
  };
  const handleActionClick = (event) => {
    onActionClick && onActionClick(event);
  };
  const fontSize = 14;
  const rootCls = classNames44(
    "at-search-bar",
    {
      "at-search-bar--fixed": fixed
    },
    className
  );
  const placeholderWrapStyle = {};
  const actionStyle = {};
  if (isFocus || !isFocus && value) {
    actionStyle.opacity = 1;
    actionStyle.marginRight = `0`;
    placeholderWrapStyle.flexGrow = 0;
  } else if (!isFocus && !value) {
    placeholderWrapStyle.flexGrow = 1;
    actionStyle.opacity = 0;
    actionStyle.marginRight = `-${(resolvedActionName.length + 1) * fontSize + fontSize / 2 + 10}px`;
  }
  if (showActionButton) {
    actionStyle.opacity = 1;
    actionStyle.marginRight = `0`;
  }
  const clearIconStyle = { display: "flex" };
  const placeholderStyle = { visibility: "hidden" };
  if (!value.length) {
    clearIconStyle.display = "none";
    placeholderStyle.visibility = "visible";
  }
  return /* @__PURE__ */ React46.createElement(View42, { className: rootCls, style: customStyle }, /* @__PURE__ */ React46.createElement(View42, { className: "at-search-bar__input-cnt" }, /* @__PURE__ */ React46.createElement(
    View42,
    {
      className: "at-search-bar__placeholder-wrap",
      style: placeholderWrapStyle
    },
    /* @__PURE__ */ React46.createElement(Text23, { className: "at-icon at-icon-search" }),
    /* @__PURE__ */ React46.createElement(Text23, { className: "at-search-bar__placeholder", style: placeholderStyle }, isFocus ? "" : resolvedPlaceholder)
  ), /* @__PURE__ */ React46.createElement(
    Input3,
    {
      className: "at-search-bar__input",
      type: inputType,
      confirmType: "search",
      value,
      focus: isFocus,
      disabled,
      maxlength: maxLength,
      enableNative,
      onInput: handleChange,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onConfirm: handleConfirm
    }
  ), /* @__PURE__ */ React46.createElement(
    View42,
    {
      className: "at-search-bar__clear",
      style: clearIconStyle,
      onTouchStart: handleClear
    },
    /* @__PURE__ */ React46.createElement(Text23, { className: "at-icon at-icon-close-circle" })
  )), /* @__PURE__ */ React46.createElement(
    View42,
    {
      className: "at-search-bar__action",
      style: actionStyle,
      onClick: handleActionClick
    },
    resolvedActionName
  ));
}
AtSearchBar.propTypes = {
  value: PropTypes40.string,
  placeholder: PropTypes40.string,
  maxLength: PropTypes40.number,
  fixed: PropTypes40.bool,
  focus: PropTypes40.bool,
  disabled: PropTypes40.bool,
  showActionButton: PropTypes40.bool,
  actionName: PropTypes40.string,
  inputType: PropTypes40.oneOf(["text", "number", "idcard", "digit"]),
  onChange: PropTypes40.func,
  onFocus: PropTypes40.func,
  onBlur: PropTypes40.func,
  onConfirm: PropTypes40.func,
  onActionClick: PropTypes40.func,
  onClear: PropTypes40.func,
  enableNative: PropTypes40.bool
};
var search_bar_default = AtSearchBar;

// src/components/load-more/index.tsx
import classNames45 from "classnames";
import PropTypes41 from "prop-types";
import React47 from "react";
import { Text as Text24, View as View43 } from "@tarojs/components";
function AtLoadMore({
  className = "",
  customStyle = "",
  loadingText,
  moreText,
  status = "more",
  moreBtnStyle = "",
  noMoreTextStyle = "",
  noMoreText,
  onClick
}) {
  const locale = useComponentLocale("LoadMore");
  const resolvedLoadingText = loadingText != null ? loadingText : locale.loadingText;
  const resolvedMoreText = moreText != null ? moreText : locale.moreText;
  const resolvedNoMoreText = noMoreText != null ? noMoreText : locale.noMoreText;
  const handleClick = (event) => {
    onClick && onClick(event);
  };
  let component = null;
  if (status === "loading") {
    component = /* @__PURE__ */ React47.createElement(activity_indicator_default, { mode: "center", content: resolvedLoadingText });
  } else if (status === "more") {
    component = /* @__PURE__ */ React47.createElement(View43, { className: "at-load-more__cnt" }, /* @__PURE__ */ React47.createElement(button_default, { full: true, onClick: handleClick, customStyle: moreBtnStyle }, resolvedMoreText));
  } else {
    component = /* @__PURE__ */ React47.createElement(Text24, { className: "at-load-more__tip", style: noMoreTextStyle }, resolvedNoMoreText);
  }
  return /* @__PURE__ */ React47.createElement(View43, { className: classNames45("at-load-more", className), style: customStyle }, component);
}
AtLoadMore.propTypes = {
  customStyle: PropTypes41.oneOfType([PropTypes41.object, PropTypes41.string]),
  className: PropTypes41.oneOfType([PropTypes41.array, PropTypes41.string]),
  noMoreTextStyle: PropTypes41.oneOfType([PropTypes41.object, PropTypes41.string]),
  moreBtnStyle: PropTypes41.oneOfType([PropTypes41.object, PropTypes41.string]),
  status: PropTypes41.oneOf(["more", "loading", "noMore"]),
  loadingText: PropTypes41.string,
  moreText: PropTypes41.string,
  noMoreText: PropTypes41.string,
  onClick: PropTypes41.func
};
var load_more_default = AtLoadMore;

// src/components/divider/index.tsx
import classNames46 from "classnames";
import PropTypes42 from "prop-types";
import React48 from "react";
import { View as View44 } from "@tarojs/components";
function AtDivider({
  className,
  customStyle,
  content = "",
  height = 0,
  fontColor = "",
  fontSize = 0,
  lineColor = "",
  children
}) {
  const rootStyle = {
    height: height ? `${pxTransform(Number(height))}` : ""
  };
  const fontStyle = {
    color: fontColor,
    fontSize: fontSize ? `${pxTransform(Number(fontSize))}` : ""
  };
  const lineStyle = {
    backgroundColor: lineColor
  };
  return /* @__PURE__ */ React48.createElement(
    View44,
    {
      className: classNames46("at-divider", className),
      style: mergeStyle(rootStyle, customStyle)
    },
    /* @__PURE__ */ React48.createElement(View44, { className: "at-divider__content", style: fontStyle }, content === "" ? children : content),
    /* @__PURE__ */ React48.createElement(View44, { className: "at-divider__line", style: lineStyle })
  );
}
AtDivider.propTypes = {
  customStyle: PropTypes42.oneOfType([PropTypes42.object, PropTypes42.string]),
  className: PropTypes42.oneOfType([PropTypes42.array, PropTypes42.string]),
  content: PropTypes42.string,
  height: PropTypes42.oneOfType([PropTypes42.number, PropTypes42.string]),
  fontColor: PropTypes42.string,
  fontSize: PropTypes42.oneOfType([PropTypes42.number, PropTypes42.string]),
  lineColor: PropTypes42.string
};

// src/components/countdown/index.tsx
import classNames47 from "classnames";
import PropTypes44 from "prop-types";
import React50, { useCallback as useCallback3, useEffect as useEffect12, useMemo, useRef as useRef11, useState as useState13 } from "react";
import { View as View46 } from "@tarojs/components";
import { useDidHide, useDidShow } from "@tarojs/taro";

// src/components/countdown/item/index.tsx
import PropTypes43 from "prop-types";
import React49 from "react";
import { Text as Text25, View as View45 } from "@tarojs/components";
function formatNum(num) {
  return num <= 9 ? `0${num}` : `${num}`;
}
function AtCountdownItem({
  num = 0,
  separator = ":"
}) {
  return /* @__PURE__ */ React49.createElement(View45, { className: "at-countdown__item" }, /* @__PURE__ */ React49.createElement(View45, { className: "at-countdown__time-box" }, /* @__PURE__ */ React49.createElement(Text25, { className: "at-countdown__time" }, formatNum(num))), /* @__PURE__ */ React49.createElement(Text25, { className: "at-countdown__separator" }, separator));
}
AtCountdownItem.propTypes = {
  num: PropTypes43.number.isRequired,
  separator: PropTypes43.string
};
var item_default3 = AtCountdownItem;

// src/components/countdown/index.tsx
var toSeconds = (day, hours, minutes, seconds) => day * 60 * 60 * 24 + hours * 60 * 60 + minutes * 60 + seconds;
function AtCountdown({
  customStyle = "",
  className = "",
  format,
  isCard = false,
  isShowDay = false,
  isShowHour = true,
  isShowMinute = true,
  day = 0,
  hours = 0,
  minutes = 0,
  seconds = 0,
  onTimeUp
}) {
  const locale = useComponentLocale("Countdown");
  const mergedFormat = useMemo(
    () => {
      var _a, _b, _c, _d;
      return {
        day: (_a = format == null ? void 0 : format.day) != null ? _a : locale.day,
        hours: (_b = format == null ? void 0 : format.hours) != null ? _b : locale.hours,
        minutes: (_c = format == null ? void 0 : format.minutes) != null ? _c : locale.minutes,
        seconds: (_d = format == null ? void 0 : format.seconds) != null ? _d : locale.seconds
      };
    },
    [
      format == null ? void 0 : format.day,
      format == null ? void 0 : format.hours,
      format == null ? void 0 : format.minutes,
      format == null ? void 0 : format.seconds,
      locale.day,
      locale.hours,
      locale.minutes,
      locale.seconds
    ]
  );
  const propsRef = useRef11({
    customStyle,
    className,
    format: mergedFormat,
    isCard,
    isShowDay,
    isShowHour,
    isShowMinute,
    day,
    hours,
    minutes,
    seconds,
    onTimeUp
  });
  const isMountedRef = useRef11(false);
  const secondsRef = useRef11(toSeconds(day, hours, minutes, seconds));
  const timerRef = useRef11();
  const calculateTime = useCallback3(() => {
    let [calcDay, calcHours, calcMinutes, calcSeconds] = [0, 0, 0, 0];
    if (secondsRef.current > 0) {
      calcDay = isShowDay ? Math.floor(secondsRef.current / (60 * 60 * 24)) : 0;
      calcHours = isShowHour ? Math.floor(secondsRef.current / (60 * 60)) - calcDay * 24 : 0;
      calcMinutes = isShowMinute ? Math.floor(secondsRef.current / 60) - calcDay * 24 * 60 - calcHours * 60 : 0;
      calcSeconds = Math.floor(secondsRef.current) - calcDay * 24 * 60 * 60 - calcHours * 60 * 60 - calcMinutes * 60;
    }
    return {
      day: calcDay,
      hours: calcHours,
      minutes: calcMinutes,
      seconds: calcSeconds
    };
  }, [isShowDay, isShowHour, isShowMinute]);
  const initialTime = calculateTime();
  const [_day, setDay] = useState13(initialTime.day);
  const [_hours, setHours] = useState13(initialTime.hours);
  const [_minutes, setMinutes] = useState13(initialTime.minutes);
  const [_seconds, setSeconds] = useState13(initialTime.seconds);
  const clearTimer = useCallback3(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = 0;
    }
  }, []);
  const countdown = useCallback3(() => {
    const {
      day: calcDay,
      hours: calcHours,
      minutes: calcMinutes,
      seconds: calcSeconds
    } = calculateTime();
    setDay(calcDay);
    setHours(calcHours);
    setMinutes(calcMinutes);
    setSeconds(calcSeconds);
    secondsRef.current--;
    if (secondsRef.current < 0) {
      clearTimer();
      onTimeUp && onTimeUp();
      return;
    }
    timerRef.current = setTimeout(() => {
      countdown();
    }, 1e3);
  }, [calculateTime, clearTimer, onTimeUp]);
  const setTimer = useCallback3(() => {
    if (!timerRef.current) countdown();
  }, [countdown]);
  useEffect12(() => {
    propsRef.current = {
      customStyle,
      className,
      format: mergedFormat,
      isCard,
      isShowDay,
      isShowHour,
      isShowMinute,
      day,
      hours,
      minutes,
      seconds,
      onTimeUp
    };
  });
  useEffect12(() => {
    const nextProps = {
      customStyle,
      className,
      format: mergedFormat,
      isCard,
      isShowDay,
      isShowHour,
      isShowMinute,
      day,
      hours,
      minutes,
      seconds,
      onTimeUp
    };
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      propsRef.current = nextProps;
      return;
    }
    if (JSON.stringify(propsRef.current) === JSON.stringify(nextProps)) return;
    propsRef.current = nextProps;
    secondsRef.current = toSeconds(day, hours, minutes, seconds);
    clearTimer();
    setTimer();
  }, [
    customStyle,
    className,
    mergedFormat,
    isCard,
    isShowDay,
    isShowHour,
    isShowMinute,
    day,
    hours,
    minutes,
    seconds,
    onTimeUp,
    clearTimer,
    setTimer
  ]);
  useEffect12(() => {
    setTimer();
    return () => {
      clearTimer();
    };
  }, [setTimer, clearTimer]);
  useDidHide(() => {
    clearTimer();
  });
  useDidShow(() => {
    setTimer();
  });
  return /* @__PURE__ */ React50.createElement(
    View46,
    {
      className: classNames47(
        {
          "at-countdown": true,
          "at-countdown--card": isCard
        },
        className
      ),
      style: customStyle
    },
    isShowDay && /* @__PURE__ */ React50.createElement(item_default3, { num: _day, separator: mergedFormat.day }),
    isShowHour && /* @__PURE__ */ React50.createElement(item_default3, { num: _hours, separator: mergedFormat.hours }),
    isShowMinute && /* @__PURE__ */ React50.createElement(item_default3, { num: _minutes, separator: mergedFormat.minutes }),
    /* @__PURE__ */ React50.createElement(item_default3, { num: _seconds, separator: mergedFormat.seconds })
  );
}
AtCountdown.propTypes = {
  customStyle: PropTypes44.oneOfType([PropTypes44.object, PropTypes44.string]),
  className: PropTypes44.oneOfType([PropTypes44.array, PropTypes44.string]),
  isCard: PropTypes44.bool,
  isShowDay: PropTypes44.bool,
  isShowHour: PropTypes44.bool,
  isShowMinute: PropTypes44.bool,
  format: PropTypes44.object,
  day: PropTypes44.number,
  hours: PropTypes44.number,
  minutes: PropTypes44.number,
  seconds: PropTypes44.number,
  onTimeUp: PropTypes44.func
};
var countdown_default = AtCountdown;

// src/components/steps/index.tsx
import classNames48 from "classnames";
import PropTypes45 from "prop-types";
import React51 from "react";
import { Text as Text26, View as View47 } from "@tarojs/components";
function AtSteps({
  customStyle = "",
  className = "",
  current = 0,
  items = [],
  onChange = noop
}) {
  const handleClick = (stepCurrent, event) => {
    onChange(stepCurrent, event);
  };
  return /* @__PURE__ */ React51.createElement(View47, { className: classNames48("at-steps", className), style: customStyle }, !!items && items.map((item, i) => /* @__PURE__ */ React51.createElement(
    View47,
    {
      key: item.title,
      className: classNames48({
        "at-steps__item": true,
        "at-steps__item--active": i === current,
        "at-steps__item--inactive": i !== current
      }),
      onClick: (event) => handleClick(i, event)
    },
    /* @__PURE__ */ React51.createElement(View47, { className: "at-steps__circular-wrap" }, i !== 0 && /* @__PURE__ */ React51.createElement(View47, { className: "at-steps__left-line" }), item.status ? /* @__PURE__ */ React51.createElement(
      View47,
      {
        className: classNames48({
          "at-icon": true,
          "at-icon-check-circle": item.status === "success",
          "at-icon-close-circle": item.status === "error",
          "at-steps__single-icon": true,
          "at-steps__single-icon--success": item.status === "success",
          "at-steps__single-icon--error": item.status === "error"
        })
      }
    ) : /* @__PURE__ */ React51.createElement(View47, { className: "at-steps__circular" }, item.icon ? /* @__PURE__ */ React51.createElement(
      Text26,
      {
        className: classNames48("at-icon", {
          [`at-icon-${item.icon.value}`]: item.icon.value,
          "at-steps__circle-icon": true
        })
      }
    ) : /* @__PURE__ */ React51.createElement(Text26, { className: "at-steps__num" }, i + 1)), i !== items.length - 1 && /* @__PURE__ */ React51.createElement(View47, { className: "at-steps__right-line" })),
    /* @__PURE__ */ React51.createElement(View47, { className: "at-steps__title" }, item.title),
    /* @__PURE__ */ React51.createElement(View47, { className: "at-steps__desc" }, item.desc)
  )));
}
AtSteps.propTypes = {
  customStyle: PropTypes45.oneOfType([PropTypes45.object, PropTypes45.string]),
  className: PropTypes45.oneOfType([PropTypes45.array, PropTypes45.string]),
  current: PropTypes45.number,
  items: PropTypes45.array,
  onChange: PropTypes45.func
};

// src/components/curtain/index.tsx
import classNames49 from "classnames";
import PropTypes46 from "prop-types";
import React52 from "react";
import { View as View48 } from "@tarojs/components";
function AtCurtain({
  className = "",
  customStyle = "",
  isOpened = false,
  closeBtnPosition = "bottom",
  onClose = noop,
  children
}) {
  const handleClose = (e) => {
    e.stopPropagation();
    onClose(e);
  };
  const stopPropagation = (e) => {
    e.stopPropagation();
  };
  const curtainClass = classNames49(
    {
      "at-curtain": true,
      "at-curtain--closed": !isOpened
    },
    className
  );
  const btnCloseClass = classNames49({
    "at-curtain__btn-close": true,
    [`at-curtain__btn-close--${closeBtnPosition}`]: closeBtnPosition
  });
  return /* @__PURE__ */ React52.createElement(
    View48,
    {
      className: curtainClass,
      style: customStyle,
      onClick: stopPropagation
    },
    /* @__PURE__ */ React52.createElement(View48, { className: "at-curtain__container" }, /* @__PURE__ */ React52.createElement(View48, { className: "at-curtain__body" }, children, /* @__PURE__ */ React52.createElement(View48, { className: btnCloseClass, onClick: handleClose })))
  );
}
AtCurtain.propTypes = {
  customStyle: PropTypes46.oneOfType([PropTypes46.object, PropTypes46.string]),
  className: PropTypes46.oneOfType([PropTypes46.array, PropTypes46.string]),
  isOpened: PropTypes46.bool,
  closeBtnPosition: PropTypes46.string,
  onClose: PropTypes46.func
};
var curtain_default = AtCurtain;

// src/components/message/index.tsx
import classNames50 from "classnames";
import PropTypes47 from "prop-types";
import React53, { useCallback as useCallback4, useEffect as useEffect13, useRef as useRef12, useState as useState14 } from "react";
import { View as View49 } from "@tarojs/components";
import Taro9, { useDidHide as useDidHide2, useDidShow as useDidShow2 } from "@tarojs/taro";
function AtMessage({
  customStyle = "",
  className = ""
}) {
  const [_isOpened, setIsOpened] = useState14(false);
  const [_message, setMessage] = useState14("");
  const [_type, setType] = useState14("info");
  const durationRef = useRef12(3e3);
  const timerRef = useRef12(null);
  const bindMessageListener = useCallback4(() => {
    Taro9.eventCenter.on("atMessage", (options = {}) => {
      const { message, type, duration } = options;
      const newDuration = duration || durationRef.current;
      durationRef.current = newDuration;
      setIsOpened(true);
      setMessage(message);
      setType(type);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsOpened(false);
      }, newDuration);
    });
    Taro9.atMessage = Taro9.eventCenter.trigger.bind(
      Taro9.eventCenter,
      "atMessage"
    );
  }, []);
  useEffect13(() => {
    bindMessageListener();
    return () => {
      Taro9.eventCenter.off("atMessage");
    };
  }, [bindMessageListener]);
  useDidShow2(() => {
    bindMessageListener();
  });
  useDidHide2(() => {
    Taro9.eventCenter.off("atMessage");
  });
  const rootCls = classNames50(
    {
      "at-message": true,
      "at-message--show": _isOpened,
      "at-message--hidden": !_isOpened
    },
    `at-message--${_type}`,
    className
  );
  return /* @__PURE__ */ React53.createElement(View49, { className: rootCls, style: customStyle }, _message);
}
AtMessage.propTypes = {
  customStyle: PropTypes47.oneOfType([PropTypes47.object, PropTypes47.string]),
  className: PropTypes47.oneOfType([PropTypes47.array, PropTypes47.string])
};
var message_default = AtMessage;

// src/components/image-picker/index.tsx
import classNames51 from "classnames";
import PropTypes48 from "prop-types";
import React54 from "react";
import { Image as Image7, View as View50 } from "@tarojs/components";
import Taro10 from "@tarojs/taro";
var generateMatrix = (files, col, showAddBtn) => {
  const matrix = [];
  const length = showAddBtn ? files.length + 1 : files.length;
  const row = Math.ceil(length / col);
  for (let i = 0; i < row; i++) {
    if (i === row - 1) {
      const lastArr = files.slice(i * col);
      if (lastArr.length < col) {
        if (showAddBtn) {
          lastArr.push({ type: "btn", uuid: uuid() });
        }
        for (let j = lastArr.length; j < col; j++) {
          lastArr.push({ type: "blank", uuid: uuid() });
        }
      }
      matrix.push(lastArr);
    } else {
      matrix.push(files.slice(i * col, (i + 1) * col));
    }
  }
  return matrix;
};
function AtImagePicker({
  className = "",
  customStyle = "",
  files = [],
  mode = "aspectFill",
  showAddBtn = true,
  multiple = false,
  length = 4,
  count,
  sizeType,
  sourceType,
  onChange = noop,
  onImageClick,
  onFail,
  children
}) {
  const ENV4 = Taro10.getEnv();
  const chooseFile = () => {
    const filePathName = ENV4 === Taro10.ENV_TYPE.ALIPAY ? "apFilePaths" : "tempFiles";
    const params = {};
    if (multiple) {
      params.count = 99;
    }
    if (count) {
      params.count = count;
    }
    if (sizeType) {
      params.sizeType = sizeType;
    }
    if (sourceType) {
      params.sourceType = sourceType;
    }
    Taro10.chooseImage(params).then((res) => {
      const targetFiles = res.tempFilePaths.map((path, i) => ({
        url: path,
        file: res[filePathName][i]
      }));
      const newFiles = files.concat(targetFiles);
      onChange(newFiles, "add");
    }).catch((err) => {
      onFail == null ? void 0 : onFail(err);
    });
  };
  const handleImageClick = (idx) => {
    onImageClick && onImageClick(idx, files[idx]);
  };
  const handleRemoveImg = (idx, event) => {
    event.stopPropagation();
    event.preventDefault();
    if (ENV4 === Taro10.ENV_TYPE.WEB) {
      window.URL.revokeObjectURL(files[idx].url);
    }
    const newFiles = files.filter((_, i) => i !== idx);
    onChange(newFiles, "remove", idx);
  };
  const rowLength = length <= 0 ? 1 : length;
  const matrix = generateMatrix(files, rowLength, showAddBtn);
  const rootCls = classNames51("at-image-picker", className);
  return /* @__PURE__ */ React54.createElement(View50, { className: rootCls, style: customStyle }, matrix.map((row, i) => /* @__PURE__ */ React54.createElement(View50, { className: "at-image-picker__flex-box", key: i + 1 }, row.map(
    (item, j) => item.url ? /* @__PURE__ */ React54.createElement(View50, { className: "at-image-picker__flex-item", key: i * length + j }, /* @__PURE__ */ React54.createElement(View50, { className: "at-image-picker__item" }, /* @__PURE__ */ React54.createElement(
      View50,
      {
        className: "at-image-picker__remove-btn",
        onClick: (event) => handleRemoveImg(i * length + j, event)
      }
    ), /* @__PURE__ */ React54.createElement(
      Image7,
      {
        className: "at-image-picker__preview-img",
        mode,
        src: item.url,
        onClick: () => handleImageClick(i * length + j)
      }
    ))) : /* @__PURE__ */ React54.createElement(
      View50,
      {
        className: "at-image-picker__flex-item",
        key: `empty_${i * length}${j}`
      },
      item.type === "btn" && /* @__PURE__ */ React54.createElement(View50, { onClick: chooseFile }, children || /* @__PURE__ */ React54.createElement(View50, { className: "at-image-picker__item at-image-picker__choose-btn" }, /* @__PURE__ */ React54.createElement(View50, { className: "add-bar" }), /* @__PURE__ */ React54.createElement(View50, { className: "add-bar" })))
    )
  ))));
}
AtImagePicker.propTypes = {
  className: PropTypes48.oneOfType([PropTypes48.string, PropTypes48.array]),
  customStyle: PropTypes48.oneOfType([PropTypes48.string, PropTypes48.object]),
  files: PropTypes48.array,
  mode: PropTypes48.oneOf([
    "scaleToFill",
    "aspectFit",
    "aspectFill",
    "widthFix",
    "top",
    "bottom",
    "center",
    "left",
    "right",
    "top left",
    "top right",
    "bottom left",
    "bottom right"
  ]),
  showAddBtn: PropTypes48.bool,
  multiple: PropTypes48.bool,
  length: PropTypes48.number,
  onChange: PropTypes48.func,
  onImageClick: PropTypes48.func,
  onFail: PropTypes48.func,
  count: PropTypes48.number,
  sizeType: PropTypes48.array,
  sourceType: PropTypes48.array
};
var image_picker_default = AtImagePicker;

// src/components/range/index.tsx
import classNames52 from "classnames";
import PropTypes49 from "prop-types";
import React55, { useEffect as useEffect14, useRef as useRef13, useState as useState15 } from "react";
import { View as View51 } from "@tarojs/components";
function AtRange({
  customStyle = "",
  className = "",
  sliderStyle = {},
  railStyle = {},
  trackStyle = {},
  value = [0, 0],
  min = 0,
  max = 100,
  disabled = false,
  blockSize = 0,
  onChange,
  onAfterChange
}) {
  const widthRef = useRef13(0);
  const leftRef = useRef13(0);
  const deltaValueRef = useRef13(max - min);
  const currentSliderRef = useRef13("");
  const [{ aX, bX }, setAxis] = useState15({ aX: 0, bX: 0 });
  const stateRef = useRef13({ aX: 0, bX: 0 });
  stateRef.current = { aX, bX };
  deltaValueRef.current = max - min;
  const triggerEvent = (funcName) => {
    const { aX: stateAX, bX: stateBX } = stateRef.current;
    const a = Math.round(stateAX / 100 * deltaValueRef.current) + min;
    const b = Math.round(stateBX / 100 * deltaValueRef.current) + min;
    const result = [a, b].sort((x, y) => x - y);
    if (funcName === "onChange") {
      onChange && onChange(result);
    } else if (funcName === "onAfterChange") {
      onAfterChange && onAfterChange(result);
    }
  };
  const setValue = (nextValue) => {
    const aXVal = Math.round(
      (nextValue[0] - min) / deltaValueRef.current * 100
    );
    const bXVal = Math.round(
      (nextValue[1] - min) / deltaValueRef.current * 100
    );
    setAxis({ aX: aXVal, bX: bXVal });
  };
  const setSliderValue = (sliderName, targetValue, funcName) => {
    const distance = Math.min(Math.max(targetValue, 0), widthRef.current);
    const sliderValue = Math.floor(distance / widthRef.current * 100);
    if (funcName) {
      setAxis((prev) => {
        const next = __spreadProps(__spreadValues({}, prev), { [sliderName]: sliderValue });
        stateRef.current = next;
        const a = Math.round(next.aX / 100 * deltaValueRef.current) + min;
        const b = Math.round(next.bX / 100 * deltaValueRef.current) + min;
        const result = [a, b].sort((x, y) => x - y);
        if (funcName === "onChange") {
          onChange && onChange(result);
        } else if (funcName === "onAfterChange") {
          onAfterChange && onAfterChange(result);
        }
        return next;
      });
    } else {
      setAxis((prev) => __spreadProps(__spreadValues({}, prev), { [sliderName]: sliderValue }));
    }
  };
  const updatePos = () => {
    delayQuerySelector(".at-range__container", 0).then((rect) => {
      var _a, _b;
      widthRef.current = Math.round((_a = rect[0]) == null ? void 0 : _a.width);
      leftRef.current = Math.round((_b = rect[0]) == null ? void 0 : _b.left);
    });
  };
  const handleClick = (event) => {
    if (currentSliderRef.current && !disabled) {
      let sliderValue = 0;
      const detail = getEventDetail(event);
      sliderValue = detail.x - leftRef.current;
      setSliderValue(currentSliderRef.current, sliderValue, "onChange");
    }
  };
  const handleTouchMove = (sliderName, event) => {
    if (disabled) return;
    event.stopPropagation();
    const clientX = event.touches[0].clientX;
    setSliderValue(sliderName, clientX - leftRef.current, "onChange");
  };
  const handleTouchEnd = (sliderName) => {
    if (disabled) return;
    currentSliderRef.current = sliderName;
    triggerEvent("onAfterChange");
  };
  useEffect14(() => {
    updatePos();
    setValue(value);
  }, []);
  const prevValueRef = useRef13(value);
  useEffect14(() => {
    var _a, _b;
    updatePos();
    if (((_a = prevValueRef.current) == null ? void 0 : _a[0]) !== (value == null ? void 0 : value[0]) || ((_b = prevValueRef.current) == null ? void 0 : _b[1]) !== (value == null ? void 0 : value[1])) {
      setValue(value);
    }
    prevValueRef.current = value;
  }, [value, min, max]);
  const rootCls = classNames52(
    "at-range",
    {
      "at-range--disabled": disabled
    },
    className
  );
  const sliderCommonStyle = {
    width: blockSize ? `${blockSize}PX` : "",
    height: blockSize ? `${blockSize}PX` : "",
    marginLeft: blockSize ? `${-blockSize / 2}PX` : ""
  };
  const sliderAStyle = __spreadProps(__spreadValues({}, sliderCommonStyle), {
    left: `${aX}%`
  });
  const sliderBStyle = __spreadProps(__spreadValues({}, sliderCommonStyle), {
    left: `${bX}%`
  });
  const containerStyle = {
    height: blockSize ? `${blockSize}PX` : ""
  };
  const smallerX = Math.min(aX, bX);
  const deltaX = Math.abs(aX - bX);
  const atTrackStyle = {
    left: `${smallerX}%`,
    width: `${deltaX}%`
  };
  return /* @__PURE__ */ React55.createElement(View51, { className: rootCls, style: customStyle, onClick: handleClick }, /* @__PURE__ */ React55.createElement(View51, { className: "at-range__container", style: containerStyle }, /* @__PURE__ */ React55.createElement(View51, { className: "at-range__rail", style: railStyle }), /* @__PURE__ */ React55.createElement(
    View51,
    {
      className: "at-range__track",
      style: mergeStyle(atTrackStyle, trackStyle)
    }
  ), /* @__PURE__ */ React55.createElement(
    View51,
    {
      className: "at-range__slider",
      style: mergeStyle(sliderAStyle, sliderStyle),
      onTouchMove: (event) => handleTouchMove("aX", event),
      onTouchEnd: () => handleTouchEnd("aX")
    }
  ), /* @__PURE__ */ React55.createElement(
    View51,
    {
      className: "at-range__slider",
      style: mergeStyle(sliderBStyle, sliderStyle),
      onTouchMove: (event) => handleTouchMove("bX", event),
      onTouchEnd: () => handleTouchEnd("bX")
    }
  )));
}
AtRange.propTypes = {
  customStyle: PropTypes49.oneOfType([PropTypes49.object, PropTypes49.string]),
  className: PropTypes49.oneOfType([PropTypes49.array, PropTypes49.string]),
  sliderStyle: PropTypes49.oneOfType([PropTypes49.object, PropTypes49.string]),
  railStyle: PropTypes49.oneOfType([PropTypes49.object, PropTypes49.string]),
  trackStyle: PropTypes49.oneOfType([PropTypes49.object, PropTypes49.string]),
  value: PropTypes49.array,
  min: PropTypes49.number,
  max: PropTypes49.number,
  disabled: PropTypes49.bool,
  blockSize: PropTypes49.number,
  onChange: PropTypes49.func,
  onAfterChange: PropTypes49.func
};
var range_default = AtRange;

// src/components/indexes/index.tsx
import classNames53 from "classnames";
import PropTypes50 from "prop-types";
import React56, { useCallback as useCallback5, useEffect as useEffect15, useRef as useRef14, useState as useState16 } from "react";
import { ScrollView as ScrollView4, View as View52 } from "@tarojs/components";
import Taro11 from "@tarojs/taro";
var ENV3 = Taro11.getEnv();
function AtIndexes({
  customStyle = "",
  className = "",
  animation = false,
  topKey = "Top",
  isVibrate = true,
  isShowToast = true,
  list = [],
  onClick,
  onScrollIntoView,
  children
}) {
  const [_scrollIntoView, setScrollIntoView] = useState16("");
  const [_scrollTop, setScrollTop] = useState16(0);
  const [_tipText, setTipText] = useState16("");
  const [_isShowToast, setIsShowToast] = useState16(false);
  const isWEB = Taro11.getEnv() === Taro11.ENV_TYPE.WEB;
  const [currentIndex, setCurrentIndex] = useState16(-1);
  const menuHeightRef = useRef14(0);
  const startTopRef = useRef14(0);
  const itemHeightRef = useRef14(0);
  const touchCurrentIndexRef = useRef14(-1);
  const [listId] = useState16(
    () => isTest() ? "indexes-list-AOTU2018" : `list-${uuid()}`
  );
  const timeoutTimerRef = useRef14();
  const listRef = useRef14(null);
  const indexMapRef = useRef14([]);
  const updateState = useCallback5(
    (state) => {
      const {
        _scrollIntoView: nextScrollIntoView,
        _tipText: nextTipText,
        _scrollTop: nextScrollTop
      } = state;
      setScrollIntoView(nextScrollIntoView);
      setTipText(nextTipText);
      setScrollTop(nextScrollTop);
      setIsShowToast(isShowToast);
      clearTimeout(timeoutTimerRef.current);
      timeoutTimerRef.current = setTimeout(() => {
        setTipText("");
        setIsShowToast(false);
      }, 3e3);
      if (isVibrate) {
        Taro11.vibrateShort();
      }
    },
    [isShowToast, isVibrate]
  );
  const jumpTarget = useCallback5(
    (_scrollIntoViewTarget, idx) => {
      const _tipTextValue = idx === 0 ? topKey : list[idx - 1].key;
      if (ENV3 === Taro11.ENV_TYPE.WEB) {
        delayQuerySelector(".at-indexes", 0).then((rect) => {
          const targetOffsetTop = listRef.current.children[idx].offsetTop;
          const _scrollTopValue = targetOffsetTop - rect[0].top;
          updateState({
            _scrollTop: _scrollTopValue,
            _scrollIntoView: _scrollIntoViewTarget,
            _tipText: _tipTextValue
          });
        });
        return;
      }
      updateState({
        _scrollIntoView: _scrollIntoViewTarget,
        _tipText: _tipTextValue
      });
    },
    [list, topKey, updateState]
  );
  const jumpTargetByKey = useCallback5(
    (key) => {
      const index = list.findIndex((item) => item.key === key);
      const targetView = `at-indexes__list-${key}`;
      jumpTarget(targetView, index + 1);
    },
    [list, jumpTarget]
  );
  const initData = useCallback5(async () => {
    var _a, _b, _c, _d;
    delayQuerySelector(".at-indexes__menu").then((rect) => {
      const len = list.length;
      menuHeightRef.current = rect[0].height;
      startTopRef.current = rect[0].top;
      itemHeightRef.current = Math.floor(menuHeightRef.current / (len + 1));
    });
    const headerHeight = ((_b = (_a = await delayQuerySelector("#at-indexes__top")) == null ? void 0 : _a[0]) == null ? void 0 : _b.height) || 0;
    const itemHeight = ((_c = await delayQuerySelector(".at-list__item")) == null ? void 0 : _c[0].height) || 0;
    const titleHeight = ((_d = await delayQuerySelector(".at-indexes__list-title")) == null ? void 0 : _d[0].height) || 0;
    indexMapRef.current = [];
    list.forEach((dataList, i) => {
      if (i === 0) {
        indexMapRef.current.push({
          key: dataList.key,
          startHeight: headerHeight,
          endHeight: dataList.items.length * itemHeight + headerHeight + titleHeight
        });
      } else {
        const prev = indexMapRef.current[i - 1];
        indexMapRef.current.push({
          key: dataList.key,
          startHeight: prev.endHeight,
          endHeight: prev.endHeight + dataList.items.length * itemHeight + titleHeight
        });
      }
    });
  }, [list]);
  const getAnchorIndex = useCallback5((scrollTop2) => {
    const index = indexMapRef.current.findIndex((item) => {
      return scrollTop2 >= item.startHeight && scrollTop2 < item.endHeight;
    });
    setCurrentIndex(index);
  }, []);
  const handleClick = (item) => {
    onClick && onClick(item);
  };
  const handleTouchMove = (event) => {
    event.stopPropagation();
    event.preventDefault();
    const pageY = event.touches[0].pageY;
    const index = Math.floor(
      (pageY - startTopRef.current) / itemHeightRef.current
    );
    if (index >= 0 && index <= list.length && touchCurrentIndexRef.current !== index) {
      touchCurrentIndexRef.current = index;
      const key = index > 0 ? list[index - 1].key : "top";
      const touchView = `at-indexes__list-${key}`;
      jumpTarget(touchView, index);
    }
  };
  const handleTouchEnd = () => {
    touchCurrentIndexRef.current = -1;
  };
  const handleScroll = (e) => {
    if (e && e.detail) {
      const scrollTop2 = e.detail.scrollTop;
      setScrollTop(scrollTop2);
      getAnchorIndex(scrollTop2);
    }
  };
  useEffect15(() => {
    onScrollIntoView && onScrollIntoView(jumpTargetByKey);
  }, [onScrollIntoView, jumpTargetByKey]);
  const listLengthRef = useRef14(list.length);
  useEffect15(() => {
    if (ENV3 === Taro11.ENV_TYPE.WEB) {
      listRef.current = document.getElementById(listId);
    }
    initData();
  }, [listId, initData]);
  useEffect15(() => {
    if (listLengthRef.current === list.length) return;
    listLengthRef.current = list.length;
    initData();
  }, [list.length, initData]);
  const toastStyle = { minWidth: pxTransform(100) };
  const rootCls = classNames53("at-indexes", className);
  const menuList = list.map((dataList, i) => {
    const { key } = dataList;
    const targetView = `at-indexes__list-${key}`;
    return /* @__PURE__ */ React56.createElement(
      View52,
      {
        className: classNames53("at-indexes__menu-item", {
          "at-indexes__menu-item--active": currentIndex === i
        }),
        key,
        onClick: () => jumpTarget(targetView, i + 1)
      },
      key
    );
  });
  const indexesList = list.map((dataList) => /* @__PURE__ */ React56.createElement(
    View52,
    {
      id: `at-indexes__list-${dataList.key}`,
      className: "at-indexes__list",
      key: dataList.key
    },
    /* @__PURE__ */ React56.createElement(View52, { className: "at-indexes__list-title" }, dataList.title),
    /* @__PURE__ */ React56.createElement(list_default, null, dataList.items && dataList.items.map((item) => /* @__PURE__ */ React56.createElement(
      item_default2,
      {
        key: item.name,
        title: item.name,
        onClick: () => handleClick(item)
      }
    )))
  ));
  return /* @__PURE__ */ React56.createElement(View52, { className: rootCls, style: customStyle }, /* @__PURE__ */ React56.createElement(
    toast_default,
    {
      customStyle: toastStyle,
      isOpened: _isShowToast,
      text: _tipText,
      duration: 2e3
    }
  ), /* @__PURE__ */ React56.createElement(
    View52,
    {
      className: "at-indexes__menu",
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd
    },
    /* @__PURE__ */ React56.createElement(
      View52,
      {
        className: "at-indexes__menu-item",
        onClick: () => jumpTarget("at-indexes__top", 0)
      },
      topKey
    ),
    menuList
  ), /* @__PURE__ */ React56.createElement(
    ScrollView4,
    {
      className: "at-indexes__body",
      id: listId,
      scrollY: true,
      scrollWithAnimation: animation,
      scrollTop: isWEB ? _scrollTop : void 0,
      scrollIntoView: !isWEB ? _scrollIntoView : "",
      onScroll: handleScroll
    },
    /* @__PURE__ */ React56.createElement(View52, { className: "at-indexes__content", id: "at-indexes__top" }, children),
    indexesList
  ));
}
AtIndexes.propTypes = {
  customStyle: PropTypes50.oneOfType([PropTypes50.object, PropTypes50.string]),
  className: PropTypes50.oneOfType([PropTypes50.array, PropTypes50.string]),
  animation: PropTypes50.bool,
  isVibrate: PropTypes50.bool,
  isShowToast: PropTypes50.bool,
  topKey: PropTypes50.string,
  list: PropTypes50.array,
  onClick: PropTypes50.func,
  onScrollIntoView: PropTypes50.func
};
var indexes_default = AtIndexes;

// src/components/calendar/index.tsx
import classnames4 from "classnames";
import dayjs5 from "dayjs";
import React61, { useEffect as useEffect17, useRef as useRef16, useState as useState18 } from "react";
import { View as View57 } from "@tarojs/components";

// src/components/calendar/body/index.tsx
import classnames2 from "classnames";
import dayjs3 from "dayjs";
import React59, { useEffect as useEffect16, useRef as useRef15, useState as useState17 } from "react";
import { Swiper, SwiperItem, View as View55 } from "@tarojs/components";

// src/components/calendar/common/helper.ts
import dayjs2 from "dayjs";
import _flow from "lodash/flow";

// src/components/calendar/common/constant.ts
var TYPE_PRE_MONTH = -1;
var TYPE_NOW_MONTH = 0;
var TYPE_NEXT_MONTH = 1;

// src/components/calendar/common/plugins.ts
import dayjs from "dayjs";
import _isEmpty from "lodash/isEmpty";
function handleActive(args, item) {
  const { selectedDate } = args;
  const { _value } = item;
  const { start, end } = selectedDate;
  const dayjsEnd = dayjs(end);
  const dayjsStart = start ? dayjs(start) : dayjsEnd;
  item.isSelected = (_value == null ? void 0 : _value.isSame(dayjsEnd)) || (_value == null ? void 0 : _value.isSame(dayjsStart)) || (_value == null ? void 0 : _value.isAfter(dayjsStart)) && (_value == null ? void 0 : _value.isBefore(dayjsEnd));
  item.isSelectedHead = _value == null ? void 0 : _value.isSame(dayjsStart);
  item.isSelectedTail = _value == null ? void 0 : _value.isSame(dayjsEnd);
  item.isToday = (_value == null ? void 0 : _value.diff(dayjs(Date.now()).startOf("day"), "day")) === 0;
  return item;
}
function handleMarks(args, item) {
  const { options } = args;
  const { _value } = item;
  const { marks } = options;
  const markList = marks.filter(
    (mark) => _value ? dayjs(mark.value).startOf("day").isSame(_value) : false
  );
  item.marks = markList.slice(0, 1);
  return item;
}
function handleDisabled(args, item) {
  const { options } = args;
  const { _value } = item;
  const { minDate, maxDate, disabledDate } = options;
  const dayjsMinDate = dayjs(minDate);
  const dayjsMaxDate = dayjs(maxDate);
  item.isDisabled = !!(minDate && (_value == null ? void 0 : _value.isBefore(dayjsMinDate.startOf("day")))) || !!(maxDate && (_value == null ? void 0 : _value.isAfter(dayjsMaxDate.startOf("day"))));
  if (!item.isDisabled && typeof disabledDate === "function" && _value) {
    item.isDisabled = !!disabledDate(_value);
  }
  return item;
}
function handleValid(args, item) {
  const { options } = args;
  const { _value } = item;
  const { validDates } = options;
  if (!_isEmpty(validDates)) {
    const isInclude = validDates.some(
      (date) => _value ? dayjs(date.value).startOf("day").isSame(_value) : false
    );
    item.isDisabled = !isInclude;
  }
  delete item._value;
  return item;
}
var plugins_default = [handleActive, handleMarks, handleDisabled, handleValid];

// src/components/calendar/common/helper.ts
var TOTAL = 7 * 6;
function getFullItem(item, options, selectedDate, isShowStatus) {
  if (options.marks.find((x) => x.value === item.value)) {
    item.marks = [
      {
        value: item.value
      }
    ];
  }
  if (!isShowStatus) return item;
  const bindedPlugins = plugins_default.map(
    (fn) => fn.bind(null, {
      options,
      selectedDate
    })
  );
  return _flow(bindedPlugins)(item);
}
function generateCalendarGroup(options) {
  return function(generateDate, selectedDate, isShowStatus) {
    const date = dayjs2(generateDate);
    const { format } = options;
    const firstDate = date.startOf("month");
    const lastDate = date.endOf("month");
    const preMonthDate = date.subtract(1, "month");
    const list = [];
    const nowMonthDays = date.daysInMonth();
    const preMonthLastDay = preMonthDate.endOf("month").day();
    for (let i2 = 1; i2 <= preMonthLastDay + 1; i2++) {
      const thisDate = firstDate.subtract(i2, "day").startOf("day");
      let item = {
        marks: [],
        _value: thisDate,
        text: thisDate.date(),
        type: TYPE_PRE_MONTH,
        value: thisDate.format(format)
      };
      item = getFullItem(item, options, selectedDate, isShowStatus);
      list.push(item);
    }
    list.reverse();
    for (let i2 = 0; i2 < nowMonthDays; i2++) {
      const thisDate = firstDate.add(i2, "day").startOf("day");
      let item = {
        marks: [],
        _value: thisDate,
        text: thisDate.date(),
        type: TYPE_NOW_MONTH,
        value: thisDate.format(format)
      };
      item = getFullItem(item, options, selectedDate, isShowStatus);
      list.push(item);
    }
    let i = 1;
    while (list.length < TOTAL) {
      const thisDate = lastDate.add(i++, "day").startOf("day");
      let item = {
        marks: [],
        _value: thisDate,
        text: thisDate.date(),
        type: TYPE_NEXT_MONTH,
        value: thisDate.format(format)
      };
      item = getFullItem(item, options, selectedDate, isShowStatus);
      list.push(item);
    }
    return {
      list,
      value: generateDate
    };
  };
}

// src/components/calendar/ui/date-list/index.tsx
import classnames from "classnames";
import React57 from "react";
import { Text as Text27, View as View53 } from "@tarojs/components";
var MAP = {
  [TYPE_PRE_MONTH]: "pre",
  [TYPE_NOW_MONTH]: "now",
  [TYPE_NEXT_MONTH]: "next"
};
function AtCalendarList({
  list,
  onClick,
  onLongClick
}) {
  const handleClick = (item) => {
    if (typeof onClick === "function") {
      onClick(item);
    }
  };
  const handleLongClick = (item) => {
    if (typeof onLongClick === "function") {
      onLongClick(item);
    }
  };
  if (!list || list.length === 0) return null;
  return /* @__PURE__ */ React57.createElement(View53, { className: "at-calendar__list flex" }, list.map((item) => /* @__PURE__ */ React57.createElement(
    View53,
    {
      key: `list-item-${item.value}`,
      onClick: () => handleClick(item),
      onLongPress: () => handleLongClick(item),
      className: classnames("flex__item", `flex__item--${MAP[item.type]}`, {
        "flex__item--today": item.isToday,
        "flex__item--active": item.isActive,
        "flex__item--selected": item.isSelected,
        "flex__item--selected-head": item.isSelectedHead,
        "flex__item--selected-tail": item.isSelectedTail,
        "flex__item--blur": item.isDisabled || item.type === TYPE_PRE_MONTH || item.type === TYPE_NEXT_MONTH
      })
    },
    /* @__PURE__ */ React57.createElement(View53, { className: "flex__item-container" }, /* @__PURE__ */ React57.createElement(View53, { className: "container-text" }, item.text)),
    /* @__PURE__ */ React57.createElement(View53, { className: "flex__item-extra extra" }, item.marks && item.marks.length > 0 ? /* @__PURE__ */ React57.createElement(View53, { className: "extra-marks" }, item.marks.map((mark, key) => /* @__PURE__ */ React57.createElement(Text27, { key, className: "mark" }, mark.value))) : null)
  )));
}
var date_list_default = AtCalendarList;

// src/components/calendar/ui/day-list/index.tsx
import React58 from "react";
import { View as View54 } from "@tarojs/components";
function AtCalendarHeader() {
  const { weekdays } = useComponentLocale("Calendar");
  return /* @__PURE__ */ React58.createElement(View54, { className: "at-calendar__header header" }, /* @__PURE__ */ React58.createElement(View54, { className: "header__flex" }, weekdays.map((weekday) => /* @__PURE__ */ React58.createElement(View54, { key: weekday, className: "header__flex-item" }, weekday))));
}
var day_list_default = AtCalendarHeader;

// src/components/calendar/body/index.tsx
var ANIMTE_DURATION = 300;
function AtCalendarBody({
  marks = [],
  selectedDate = {
    end: Date.now(),
    start: Date.now()
  },
  format = "YYYY-MM-DD",
  generateDate = Date.now(),
  validDates,
  minDate,
  maxDate,
  disabledDate,
  selectedDates,
  isSwiper,
  isVertical,
  onDayClick,
  onLongClick,
  onSwipeMonth
}) {
  const changeCountRef = useRef15(0);
  const currentSwiperIndexRef = useRef15(1);
  const startXRef = useRef15(0);
  const swipeStartPointRef = useRef15(0);
  const isPreMonthRef = useRef15(false);
  const maxWidthRef = useRef15(0);
  const isTouchingRef = useRef15(false);
  const generateFuncRef = useRef15(
    generateCalendarGroup({
      validDates,
      format,
      minDate,
      maxDate,
      disabledDate,
      marks,
      selectedDates
    })
  );
  const getGroups = (genDate, selDate) => {
    const dayjsDate = dayjs3(genDate);
    const arr = [];
    const preList = generateFuncRef.current(
      dayjsDate.subtract(1, "month").valueOf(),
      selDate
    );
    const nowList = generateFuncRef.current(
      genDate,
      selDate,
      true
    );
    const nextList = generateFuncRef.current(
      dayjsDate.add(1, "month").valueOf(),
      selDate
    );
    const preListIndex = currentSwiperIndexRef.current === 0 ? 2 : currentSwiperIndexRef.current - 1;
    const nextListIndex = currentSwiperIndexRef.current === 2 ? 0 : currentSwiperIndexRef.current + 1;
    arr[preListIndex] = preList;
    arr[nextListIndex] = nextList;
    arr[currentSwiperIndexRef.current] = nowList;
    return arr;
  };
  const [listGroup, setListGroup] = useState17(
    () => getGroups(generateDate, selectedDate)
  );
  const [offsetSize, setOffsetSize] = useState17(0);
  const [isAnimate, setIsAnimate] = useState17(false);
  useEffect16(() => {
    delayQuerySelector(".at-calendar-slider__main").then((res) => {
      maxWidthRef.current = res[0].width;
    });
  }, []);
  const isMountedRef = useRef15(false);
  useEffect16(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return;
    }
    generateFuncRef.current = generateCalendarGroup({
      validDates,
      format,
      minDate,
      maxDate,
      disabledDate,
      marks,
      selectedDates
    });
    const nextListGroup = getGroups(generateDate, selectedDate);
    setOffsetSize(0);
    setListGroup(nextListGroup);
  }, [
    validDates,
    marks,
    format,
    minDate,
    maxDate,
    disabledDate,
    generateDate,
    selectedDate,
    selectedDates
  ]);
  const handleTouchStart = (e) => {
    if (!isSwiper) {
      return;
    }
    isTouchingRef.current = true;
    startXRef.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    if (!isSwiper) {
      return;
    }
    if (!isTouchingRef.current) return;
    const { clientX } = e.touches[0];
    const nextOffsetSize = clientX - startXRef.current;
    setOffsetSize(nextOffsetSize);
  };
  const animateMoveSlide = (offset, callback) => {
    setIsAnimate(true);
    Promise.resolve().then(() => {
      setOffsetSize(offset);
      setTimeout(() => {
        setIsAnimate(false);
        callback == null ? void 0 : callback();
      }, ANIMTE_DURATION);
    });
  };
  const handleTouchEnd = () => {
    if (!isSwiper) {
      return;
    }
    isTouchingRef.current = false;
    const isRight = offsetSize > 0;
    const breakpoint = maxWidthRef.current / 2;
    const absOffsetSize = Math.abs(offsetSize);
    if (absOffsetSize > breakpoint) {
      const res = isRight ? maxWidthRef.current : -maxWidthRef.current;
      animateMoveSlide(res, () => {
        onSwipeMonth(isRight ? -1 : 1);
      });
      return;
    }
    animateMoveSlide(0);
  };
  const handleChange = (e) => {
    const { current, source } = e.detail;
    if (source === "touch") {
      currentSwiperIndexRef.current = current;
      changeCountRef.current += 1;
    }
  };
  const handleAnimateFinish = () => {
    if (changeCountRef.current > 0) {
      onSwipeMonth(
        isPreMonthRef.current ? -changeCountRef.current : changeCountRef.current
      );
      changeCountRef.current = 0;
    }
  };
  const handleSwipeTouchStart = (e) => {
    const { clientY, clientX } = e.changedTouches[0];
    swipeStartPointRef.current = isVertical ? clientY : clientX;
  };
  const handleSwipeTouchEnd = (e) => {
    const { clientY, clientX } = e.changedTouches[0];
    isPreMonthRef.current = isVertical ? clientY - swipeStartPointRef.current > 0 : clientX - swipeStartPointRef.current > 0;
  };
  if (!isSwiper) {
    return /* @__PURE__ */ React59.createElement(
      View55,
      {
        className: classnames2(
          "main",
          "at-calendar-slider__main",
          `at-calendar-slider__main--${process.env.TARO_ENV}`
        )
      },
      /* @__PURE__ */ React59.createElement(day_list_default, null),
      /* @__PURE__ */ React59.createElement(View55, { className: "main__body body" }, /* @__PURE__ */ React59.createElement(View55, { className: "body__slider body__slider--now" }, /* @__PURE__ */ React59.createElement(
        date_list_default,
        {
          list: listGroup[1].list,
          onClick: onDayClick,
          onLongClick
        }
      )))
    );
  }
  if (process.env.TARO_ENV === "h5") {
    return /* @__PURE__ */ React59.createElement(
      View55,
      {
        className: classnames2(
          "main",
          "at-calendar-slider__main",
          `at-calendar-slider__main--${process.env.TARO_ENV}`
        ),
        onTouchEnd: handleTouchEnd,
        onTouchMove: handleTouchMove,
        onTouchStart: handleTouchStart
      },
      /* @__PURE__ */ React59.createElement(day_list_default, null),
      /* @__PURE__ */ React59.createElement(
        View55,
        {
          className: classnames2("main__body  body", {
            "main__body--slider": isSwiper,
            "main__body--animate": isAnimate
          }),
          style: {
            transform: isSwiper ? `translateX(-100%) translate3d(${offsetSize},0,0)` : "",
            WebkitTransform: isSwiper ? `translateX(-100%) translate3d(${offsetSize}px,0,0)` : ""
          }
        },
        /* @__PURE__ */ React59.createElement(View55, { className: "body__slider body__slider--pre" }, /* @__PURE__ */ React59.createElement(date_list_default, { list: listGroup[0].list })),
        /* @__PURE__ */ React59.createElement(View55, { className: "body__slider body__slider--now" }, /* @__PURE__ */ React59.createElement(
          date_list_default,
          {
            list: listGroup[1].list,
            onClick: onDayClick,
            onLongClick
          }
        )),
        /* @__PURE__ */ React59.createElement(View55, { className: "body__slider body__slider--next" }, /* @__PURE__ */ React59.createElement(date_list_default, { list: listGroup[2].list }))
      )
    );
  }
  return /* @__PURE__ */ React59.createElement(
    View55,
    {
      className: classnames2(
        "main",
        "at-calendar-slider__main",
        `at-calendar-slider__main--${process.env.TARO_ENV}`
      )
    },
    /* @__PURE__ */ React59.createElement(day_list_default, null),
    /* @__PURE__ */ React59.createElement(
      Swiper,
      {
        circular: true,
        current: 1,
        skipHiddenItemLayout: true,
        className: classnames2("main__body"),
        onChange: handleChange,
        vertical: isVertical,
        onAnimationFinish: handleAnimateFinish,
        onTouchEnd: handleSwipeTouchEnd,
        onTouchStart: handleSwipeTouchStart
      },
      listGroup.map((item, key) => /* @__PURE__ */ React59.createElement(SwiperItem, { key, itemId: key.toString() }, /* @__PURE__ */ React59.createElement(
        date_list_default,
        {
          list: item.list,
          onClick: onDayClick,
          onLongClick
        }
      )))
    )
  );
}
var body_default2 = AtCalendarBody;

// src/components/calendar/controller/index.tsx
import classnames3 from "classnames";
import dayjs4 from "dayjs";
import React60 from "react";
import { Picker, Text as Text28, View as View56 } from "@tarojs/components";
function AtCalendarController({
  generateDate,
  minDate,
  maxDate,
  monthFormat,
  hideArrow,
  onPreMonth,
  onNextMonth,
  onSelectDate
}) {
  const dayjsDate = dayjs4(generateDate);
  const dayjsMinDate = !!minDate && dayjs4(minDate);
  const dayjsMaxDate = !!maxDate && dayjs4(maxDate);
  const isMinMonth = dayjsMinDate && dayjsMinDate.startOf("month").isSame(dayjsDate);
  const isMaxMonth = dayjsMaxDate && dayjsMaxDate.startOf("month").isSame(dayjsDate);
  const minDateValue = dayjsMinDate ? dayjsMinDate.format("YYYY-MM") : "";
  const maxDateValue = dayjsMaxDate ? dayjsMaxDate.format("YYYY-MM") : "";
  return /* @__PURE__ */ React60.createElement(View56, { className: "at-calendar__controller controller" }, hideArrow ? null : /* @__PURE__ */ React60.createElement(
    View56,
    {
      className: classnames3("controller__arrow controller__arrow--left", {
        "controller__arrow--disabled": isMinMonth
      }),
      onClick: () => onPreMonth(isMinMonth)
    }
  ), /* @__PURE__ */ React60.createElement(
    Picker,
    {
      mode: "date",
      fields: "month",
      end: maxDateValue,
      start: minDateValue,
      onChange: onSelectDate,
      value: dayjsDate.format("YYYY-MM")
    },
    /* @__PURE__ */ React60.createElement(Text28, { className: "controller__info" }, dayjsDate.format(monthFormat))
  ), hideArrow ? null : /* @__PURE__ */ React60.createElement(
    View56,
    {
      className: classnames3("controller__arrow controller__arrow--right", {
        "controller__arrow--disabled": isMaxMonth
      }),
      onClick: () => onNextMonth(isMaxMonth)
    }
  ));
}
var controller_default = AtCalendarController;

// src/components/calendar/index.tsx
function AtCalendar(props) {
  const calendarLocale = useComponentLocale("Calendar");
  const {
    validDates = [],
    marks = [],
    isSwiper = true,
    hideArrow = false,
    isVertical = false,
    selectedDates = [],
    isMultiSelect = false,
    format = "YYYY-MM-DD",
    currentDate = Date.now(),
    monthFormat,
    minDate,
    maxDate,
    disabledDate,
    className,
    onMonthChange,
    onClickPreMonth,
    onClickNextMonth,
    onDayClick,
    onSelectDate,
    onDayLongClick
  } = props;
  const resolvedMonthFormat = monthFormat != null ? monthFormat : calendarLocale.monthFormat;
  const getSelectedDate = (start, end) => {
    const stateValue = {
      start,
      end: start
    };
    if (typeof end !== "undefined") {
      stateValue.end = end;
    }
    return stateValue;
  };
  const getInitializeState = (date, multiSelect) => {
    let end;
    let start;
    let generateDateValue;
    if (!date) {
      const dayjsStart = dayjs5();
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      return {
        generateDate: generateDateValue,
        selectedDate: {
          start: ""
        }
      };
    }
    if (multiSelect) {
      const { start: cStart, end: cEnd } = date;
      const dayjsStart = dayjs5(cStart);
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      end = cEnd ? dayjs5(cEnd).startOf("day").valueOf() : start;
    } else {
      const dayjsStart = dayjs5(date);
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      end = start;
    }
    return {
      generateDate: generateDateValue,
      selectedDate: getSelectedDate(start, end)
    };
  };
  const [generateDate, setGenerateDate] = useState18(
    () => getInitializeState(currentDate, isMultiSelect).generateDate
  );
  const [selectedDate, setSelectedDate] = useState18(
    () => getInitializeState(currentDate, isMultiSelect).selectedDate
  );
  const prevCurrentDateRef = useRef16(currentDate);
  const prevIsMultiSelectRef = useRef16(isMultiSelect);
  useEffect17(() => {
    if (!currentDate || currentDate === prevCurrentDateRef.current) {
      prevCurrentDateRef.current = currentDate;
      prevIsMultiSelectRef.current = isMultiSelect;
      return;
    }
    if (isMultiSelect && prevIsMultiSelectRef.current) {
      const { start, end } = currentDate;
      const { start: preStart, end: preEnd } = prevCurrentDateRef.current;
      if (start === preStart && preEnd === end) {
        prevCurrentDateRef.current = currentDate;
        prevIsMultiSelectRef.current = isMultiSelect;
        return;
      }
    }
    const stateValue = getInitializeState(currentDate, isMultiSelect);
    setGenerateDate(stateValue.generateDate);
    setSelectedDate(stateValue.selectedDate);
    prevCurrentDateRef.current = currentDate;
    prevIsMultiSelectRef.current = isMultiSelect;
  }, [currentDate, isMultiSelect]);
  const triggerChangeDate = (value) => {
    if (typeof onMonthChange !== "function") return;
    onMonthChange(value.format(format));
  };
  const setMonth = (vectorCount) => {
    const _generateDate = dayjs5(generateDate).add(vectorCount, "month");
    const nextGenerateDate = _generateDate.valueOf();
    setGenerateDate(nextGenerateDate);
    if (vectorCount && typeof onMonthChange === "function") {
      onMonthChange(_generateDate.format(format));
    }
  };
  const handleClickPreMonth = (isMinMonth) => {
    if (isMinMonth === true) {
      return;
    }
    setMonth(-1);
    if (typeof onClickPreMonth === "function") {
      onClickPreMonth();
    }
  };
  const handleClickNextMonth = (isMaxMonth) => {
    if (isMaxMonth === true) {
      return;
    }
    setMonth(1);
    if (typeof onClickNextMonth === "function") {
      onClickNextMonth();
    }
  };
  const handleSelectDate = (e) => {
    const { value } = e.detail;
    const _generateDate = dayjs5(value);
    const _generateDateValue = _generateDate.valueOf();
    if (generateDate === _generateDateValue) return;
    triggerChangeDate(_generateDate);
    setGenerateDate(_generateDateValue);
  };
  const notifySelectedDate = (selectDate) => {
    if (typeof onSelectDate === "function") {
      const info = {
        start: dayjs5(selectDate.start).format(format)
      };
      if (selectDate.end) {
        info.end = dayjs5(selectDate.end).format(format);
      }
      onSelectDate({
        value: info
      });
    }
  };
  const getSingleSelectdState = (value, currentGenerateDate) => {
    const stateValue = {
      selectedDate: getSelectedDate(value.valueOf())
    };
    const dayjsGenerateDate = value.startOf("month");
    const generateDateValue = dayjsGenerateDate.valueOf();
    if (generateDateValue !== currentGenerateDate) {
      triggerChangeDate(dayjsGenerateDate);
      stateValue.generateDate = generateDateValue;
    }
    return stateValue;
  };
  const isDateDisabled = (date) => {
    const day = date.startOf("day");
    if (minDate && day.isBefore(dayjs5(minDate).startOf("day"))) return true;
    if (maxDate && day.isAfter(dayjs5(maxDate).startOf("day"))) return true;
    if (validDates && validDates.length > 0) {
      const included = validDates.some(
        (d) => dayjs5(d.value).startOf("day").isSame(day)
      );
      if (!included) return true;
    }
    if (typeof disabledDate === "function" && disabledDate(day)) return true;
    return false;
  };
  const rangeHasDisabledDate = (startUnix, endUnix) => {
    let cursor = dayjs5(Math.min(startUnix, endUnix)).startOf("day");
    const end = dayjs5(Math.max(startUnix, endUnix)).startOf("day");
    while (cursor.isBefore(end) || cursor.isSame(end)) {
      if (isDateDisabled(cursor)) return true;
      cursor = cursor.add(1, "day");
    }
    return false;
  };
  const getMultiSelectedState = (value, currentSelectedDate) => {
    const { end, start } = currentSelectedDate;
    const valueUnix = value.valueOf();
    const state = {
      selectedDate: currentSelectedDate
    };
    if (end) {
      state.selectedDate = getSelectedDate(valueUnix, 0);
    } else {
      const nextStart = Math.min(valueUnix, +start);
      const nextEnd = Math.max(valueUnix, +start);
      if (rangeHasDisabledDate(nextStart, nextEnd)) {
        state.selectedDate = getSelectedDate(valueUnix, 0);
      } else {
        state.selectedDate = __spreadProps(__spreadValues({}, currentSelectedDate), {
          end: nextEnd,
          start: nextStart
        });
      }
    }
    return state;
  };
  const handleDayClick = (item) => {
    const { isDisabled, value } = item;
    if (isDisabled) return;
    const dayjsDate = dayjs5(value);
    let stateValue = {};
    if (isMultiSelect) {
      stateValue = getMultiSelectedState(dayjsDate, selectedDate);
    } else {
      stateValue = getSingleSelectdState(dayjsDate, generateDate);
    }
    if (stateValue.generateDate != null) {
      setGenerateDate(stateValue.generateDate);
    }
    if (stateValue.selectedDate != null) {
      setSelectedDate(stateValue.selectedDate);
      notifySelectedDate(stateValue.selectedDate);
    }
    if (typeof onDayClick === "function") {
      onDayClick({ value: item.value });
    }
  };
  const handleDayLongClick = (item) => {
    if (typeof onDayLongClick === "function") {
      onDayLongClick({ value: item.value });
    }
  };
  return /* @__PURE__ */ React61.createElement(View57, { className: classnames4("at-calendar", className) }, /* @__PURE__ */ React61.createElement(
    controller_default,
    {
      minDate,
      maxDate,
      hideArrow,
      monthFormat: resolvedMonthFormat,
      generateDate,
      onPreMonth: handleClickPreMonth,
      onNextMonth: handleClickNextMonth,
      onSelectDate: handleSelectDate
    }
  ), /* @__PURE__ */ React61.createElement(
    body_default2,
    {
      validDates,
      marks,
      format,
      minDate,
      maxDate,
      disabledDate,
      isSwiper,
      isVertical,
      selectedDate,
      selectedDates,
      generateDate,
      onDayClick: handleDayClick,
      onSwipeMonth: setMonth,
      onLongClick: handleDayLongClick
    }
  ));
}
var calendar_default = AtCalendar;

// src/components/fab/index.tsx
import classNames54 from "classnames";
import PropTypes51 from "prop-types";
import React62 from "react";
import { View as View58 } from "@tarojs/components";
function AtFab({
  size = "normal",
  className,
  children,
  onClick
}) {
  const handleClick = (e) => {
    if (typeof onClick === "function") {
      onClick(e);
    }
  };
  const rootClass = classNames54("at-fab", className, {
    [`at-fab--${size}`]: size
  });
  return /* @__PURE__ */ React62.createElement(View58, { className: rootClass, onClick: handleClick }, children);
}
AtFab.propTypes = {
  size: PropTypes51.oneOf(["normal", "small"]),
  onClick: PropTypes51.func
};
var fab_default = AtFab;

// src/components/config-provider/index.tsx
import merge from "lodash/merge";
import React63, { useMemo as useMemo2 } from "react";
function ConfigProvider({
  locale,
  children
}) {
  const mergedLocale = useMemo2(() => merge({}, defaultLocale, locale), [locale]);
  return /* @__PURE__ */ React63.createElement(ConfigContext.Provider, { value: { locale: mergedLocale } }, children);
}

// src/common/component.tsx
import { Component } from "react";
var objectToString2 = (style) => {
  if (style && typeof style === "object") {
    let styleStr = "";
    Object.keys(style).forEach((key) => {
      const lowerCaseKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      styleStr += `${lowerCaseKey}:${style[key]};`;
    });
    return styleStr;
  } else if (style && typeof style === "string") {
    return style;
  }
  return "";
};
var AtComponent = class extends Component {
  /**
   * 合并 style
   * @param {Object|String} style1
   * @param {Object|String} style2
   * @returns {String}
   */
  mergeStyle(style1, style2) {
    if (style1 && typeof style1 === "object" && style2 && typeof style2 === "object") {
      return Object.assign({}, style1, style2);
    }
    return objectToString2(style1) + objectToString2(style2);
  }
};
export {
  accordion_default as AtAccordion,
  action_sheet_default as AtActionSheet,
  item_default as AtActionSheetItem,
  activity_indicator_default as AtActivityIndicator,
  avatar_default as AtAvatar,
  AtBadge,
  button_default as AtButton,
  calendar_default as AtCalendar,
  AtCard,
  checkbox_default as AtCheckbox,
  AtComponent,
  countdown_default as AtCountdown,
  curtain_default as AtCurtain,
  AtDivider,
  drawer_default as AtDrawer,
  fab_default as AtFab,
  float_layout_default as AtFloatLayout,
  form_default as AtForm,
  grid_default as AtGrid,
  AtIcon,
  image_picker_default as AtImagePicker,
  indexes_default as AtIndexes,
  input_default as AtInput,
  input_number_default as AtInputNumber,
  list_default as AtList,
  item_default2 as AtListItem,
  load_more_default as AtLoadMore,
  loading_default as AtLoading,
  message_default as AtMessage,
  modal_default as AtModal,
  action_default as AtModalAction,
  content_default as AtModalContent,
  header_default2 as AtModalHeader,
  nav_bar_default as AtNavBar,
  noticebar_default as AtNoticebar,
  pagination_default as AtPagination,
  AtProgress,
  radio_default as AtRadio,
  range_default as AtRange,
  rate_default as AtRate,
  search_bar_default as AtSearchBar,
  segmented_control_default as AtSegmentedControl,
  slider_default as AtSlider,
  AtSteps,
  swipe_action_default as AtSwipeAction,
  switch_default as AtSwitch,
  tab_bar_default as AtTabBar,
  tabs_default as AtTabs,
  tabs_pane_default as AtTabsPane,
  AtTag,
  textarea_default as AtTextarea,
  AtTimeline,
  toast_default as AtToast,
  ConfigProvider,
  en_US_default as enUS,
  zh_CN_default as zhCN
};
//# sourceMappingURL=index.esm.js.map