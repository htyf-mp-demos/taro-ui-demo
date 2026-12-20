var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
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
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  AtAccordion: () => accordion_default,
  AtActionSheet: () => action_sheet_default,
  AtActionSheetItem: () => item_default,
  AtActivityIndicator: () => activity_indicator_default,
  AtAvatar: () => avatar_default,
  AtBadge: () => AtBadge,
  AtButton: () => button_default,
  AtCalendar: () => calendar_default,
  AtCard: () => AtCard,
  AtCheckbox: () => checkbox_default,
  AtComponent: () => AtComponent,
  AtCountdown: () => countdown_default,
  AtCurtain: () => curtain_default,
  AtDivider: () => AtDivider,
  AtDrawer: () => drawer_default,
  AtFab: () => fab_default,
  AtFloatLayout: () => float_layout_default,
  AtForm: () => form_default,
  AtGrid: () => grid_default,
  AtIcon: () => AtIcon,
  AtImagePicker: () => image_picker_default,
  AtIndexes: () => indexes_default,
  AtInput: () => input_default,
  AtInputNumber: () => input_number_default,
  AtList: () => list_default,
  AtListItem: () => item_default2,
  AtLoadMore: () => load_more_default,
  AtLoading: () => loading_default,
  AtMessage: () => message_default,
  AtModal: () => modal_default,
  AtModalAction: () => action_default,
  AtModalContent: () => content_default,
  AtModalHeader: () => header_default2,
  AtNavBar: () => nav_bar_default,
  AtNoticebar: () => noticebar_default,
  AtPagination: () => pagination_default,
  AtProgress: () => AtProgress,
  AtRadio: () => radio_default,
  AtRange: () => range_default,
  AtRate: () => rate_default,
  AtSearchBar: () => search_bar_default,
  AtSegmentedControl: () => segmented_control_default,
  AtSlider: () => slider_default,
  AtSteps: () => AtSteps,
  AtSwipeAction: () => swipe_action_default,
  AtSwitch: () => switch_default,
  AtTabBar: () => tab_bar_default,
  AtTabs: () => tabs_default,
  AtTabsPane: () => tabs_pane_default,
  AtTag: () => AtTag,
  AtTextarea: () => textarea_default,
  AtTimeline: () => AtTimeline,
  AtToast: () => toast_default,
  ConfigProvider: () => ConfigProvider,
  enUS: () => en_US_default,
  zhCN: () => zh_CN_default
});
module.exports = __toCommonJS(src_exports);

// src/components/action-sheet/index.tsx
var import_classnames4 = __toESM(require("classnames"));
var import_prop_types2 = __toESM(require("prop-types"));
var import_react4 = __toESM(require("react"));
var import_components4 = require("@tarojs/components");

// src/components/action-sheet/body/index.tsx
var import_classnames = __toESM(require("classnames"));
var import_react = __toESM(require("react"));
var import_components = require("@tarojs/components");
function AtActionSheetBody({
  className,
  children
}) {
  const rootClass = (0, import_classnames.default)("at-action-sheet__body", className);
  return /* @__PURE__ */ import_react.default.createElement(import_components.View, { className: rootClass }, children);
}
var body_default = AtActionSheetBody;

// src/components/action-sheet/footer/index.tsx
var import_classnames2 = __toESM(require("classnames"));
var import_prop_types = __toESM(require("prop-types"));
var import_react2 = __toESM(require("react"));
var import_components2 = require("@tarojs/components");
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
  const rootClass = (0, import_classnames2.default)("at-action-sheet__footer", className);
  return /* @__PURE__ */ import_react2.default.createElement(import_components2.View, { onClick: handleClick, className: rootClass }, children);
}
AtActionSheetFooter.propTypes = {
  onClick: import_prop_types.default.func
};
var footer_default = AtActionSheetFooter;

// src/components/action-sheet/header/index.tsx
var import_classnames3 = __toESM(require("classnames"));
var import_react3 = __toESM(require("react"));
var import_components3 = require("@tarojs/components");
function AtActionSheetHeader({
  className,
  children
}) {
  const rootClass = (0, import_classnames3.default)("at-action-sheet__header", className);
  return /* @__PURE__ */ import_react3.default.createElement(import_components3.View, { className: rootClass }, children);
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
  const [_isOpened, setIsOpened] = (0, import_react4.useState)(isOpened);
  const prevIsOpenedPropRef = (0, import_react4.useRef)(isOpened);
  const handleClose = () => {
    if (typeof onClose === "function") {
      onClose();
    }
  };
  (0, import_react4.useEffect)(() => {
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
  const rootClass = (0, import_classnames4.default)(
    "at-action-sheet",
    {
      "at-action-sheet--active": _isOpened
    },
    className
  );
  return /* @__PURE__ */ import_react4.default.createElement(import_components4.View, { className: rootClass, onTouchMove: handleTouchMove }, /* @__PURE__ */ import_react4.default.createElement(import_components4.View, { onClick: close, className: "at-action-sheet__overlay" }), /* @__PURE__ */ import_react4.default.createElement(import_components4.View, { className: "at-action-sheet__container" }, title && /* @__PURE__ */ import_react4.default.createElement(header_default, null, title), /* @__PURE__ */ import_react4.default.createElement(body_default, null, children), cancelText && /* @__PURE__ */ import_react4.default.createElement(footer_default, { onClick: handleCancel }, cancelText)));
}
AtActionSheet.propTypes = {
  title: import_prop_types2.default.string,
  onClose: import_prop_types2.default.func,
  onCancel: import_prop_types2.default.func,
  isOpened: import_prop_types2.default.bool.isRequired,
  cancelText: import_prop_types2.default.string
};
var action_sheet_default = AtActionSheet;

// src/components/action-sheet/body/item/index.tsx
var import_classnames5 = __toESM(require("classnames"));
var import_prop_types3 = __toESM(require("prop-types"));
var import_react5 = __toESM(require("react"));
var import_components5 = require("@tarojs/components");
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
  const rootClass = (0, import_classnames5.default)("at-action-sheet__item", className);
  return /* @__PURE__ */ import_react5.default.createElement(import_components5.View, { className: rootClass, onClick: handleClick }, children);
}
AtActionSheetItem.propTypes = {
  onClick: import_prop_types3.default.func
};
var item_default = AtActionSheetItem;

// src/components/activity-indicator/index.tsx
var import_classnames6 = __toESM(require("classnames"));
var import_prop_types5 = __toESM(require("prop-types"));
var import_react8 = __toESM(require("react"));
var import_components7 = require("@tarojs/components");

// src/components/loading/index.tsx
var import_prop_types4 = __toESM(require("prop-types"));
var import_react7 = __toESM(require("react"));
var import_components6 = require("@tarojs/components");

// src/common/utils.ts
var import_taro = __toESM(require("@tarojs/taro"));
var import_react6 = __toESM(require("react"));
var ENV = import_taro.default.getEnv();
function delay(delayTime = 25) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, delayTime);
  });
}
function delayQuerySelector(selectorStr, delayTime = 500) {
  return new Promise((resolve) => {
    import_taro.default.nextTick(() => {
      const selector = import_taro.default.createSelectorQuery();
      delay(delayTime).then(() => {
        selector.select(selectorStr).boundingClientRect().exec((res) => {
          resolve(res);
        });
      });
    });
  });
}
function delayGetClientRect({ selectorStr, delayTime = 500 }) {
  const selector = import_taro.default.createSelectorQuery();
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
    case import_taro.default.ENV_TYPE.WEB:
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
    case import_taro.default.ENV_TYPE.WEAPP:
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
    case import_taro.default.ENV_TYPE.ALIPAY:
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
    case import_taro.default.ENV_TYPE.SWAN:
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
  if (ENV !== import_taro.default.ENV_TYPE.WEB) {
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
  return import_taro.default.pxTransform(size);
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
  return /* @__PURE__ */ import_react7.default.createElement(import_components6.View, { className: "at-loading", style: sizeStyle }, /* @__PURE__ */ import_react7.default.createElement(import_components6.View, { className: "at-loading__ring", style: ringStyle }), /* @__PURE__ */ import_react7.default.createElement(import_components6.View, { className: "at-loading__ring", style: ringStyle }), /* @__PURE__ */ import_react7.default.createElement(import_components6.View, { className: "at-loading__ring", style: ringStyle }));
}
AtLoading.propTypes = {
  size: import_prop_types4.default.oneOfType([import_prop_types4.default.string, import_prop_types4.default.number]),
  color: import_prop_types4.default.oneOfType([import_prop_types4.default.string, import_prop_types4.default.number])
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
  const rootClass = (0, import_classnames6.default)(
    "at-activity-indicator",
    {
      "at-activity-indicator--center": mode === "center",
      "at-activity-indicator--isopened": isOpened
    },
    className
  );
  return /* @__PURE__ */ import_react8.default.createElement(import_components7.View, { className: rootClass }, /* @__PURE__ */ import_react8.default.createElement(import_components7.View, { className: "at-activity-indicator__body" }, /* @__PURE__ */ import_react8.default.createElement(loading_default, { size, color })), content && /* @__PURE__ */ import_react8.default.createElement(import_components7.Text, { className: "at-activity-indicator__content" }, content));
}
AtActivityIndicator.propTypes = {
  size: import_prop_types5.default.number,
  mode: import_prop_types5.default.string,
  color: import_prop_types5.default.string,
  content: import_prop_types5.default.string,
  className: import_prop_types5.default.oneOfType([import_prop_types5.default.array, import_prop_types5.default.string]),
  isOpened: import_prop_types5.default.bool
};
var activity_indicator_default = AtActivityIndicator;

// src/components/avatar/index.tsx
var import_classnames7 = __toESM(require("classnames"));
var import_prop_types6 = __toESM(require("prop-types"));
var import_react9 = __toESM(require("react"));
var import_components8 = require("@tarojs/components");
var TaroComponents = __toESM(require("@tarojs/components"));
var import_taro2 = __toESM(require("@tarojs/taro"));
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
  const isWEAPP = import_taro2.default.getEnv() === import_taro2.default.ENV_TYPE.WEAPP;
  const rootClassName = ["at-avatar"];
  const iconSize = SIZE_CLASS[size || "normal"];
  const classObject = {
    [`at-avatar--${iconSize}`]: iconSize,
    "at-avatar--circle": circle
  };
  let letter = "";
  if (text) letter = text[0];
  let elem;
  if (openData && openData.type === "userAvatarUrl" && isWEAPP && import_taro2.default.canIUse("open-data")) {
    const OpenData2 = TaroComponents.OpenData;
    elem = /* @__PURE__ */ import_react9.default.createElement(OpenData2, { type: openData.type });
  } else if (image) {
    elem = /* @__PURE__ */ import_react9.default.createElement(import_components8.Image, { className: "at-avatar__img", src: image });
  } else {
    elem = /* @__PURE__ */ import_react9.default.createElement(import_components8.Text, { className: "at-avatar__text" }, letter);
  }
  return /* @__PURE__ */ import_react9.default.createElement(
    import_components8.View,
    {
      className: (0, import_classnames7.default)(rootClassName, classObject, className),
      style: customStyle
    },
    elem
  );
}
AtAvatar.propTypes = {
  size: import_prop_types6.default.oneOf(["large", "normal", "small"]),
  circle: import_prop_types6.default.bool,
  text: import_prop_types6.default.string,
  image: import_prop_types6.default.string,
  openData: import_prop_types6.default.object,
  customStyle: import_prop_types6.default.oneOfType([import_prop_types6.default.object, import_prop_types6.default.string]),
  className: import_prop_types6.default.oneOfType([import_prop_types6.default.array, import_prop_types6.default.string])
};
var avatar_default = AtAvatar;

// src/components/badge/index.tsx
var import_classnames8 = __toESM(require("classnames"));
var import_prop_types7 = __toESM(require("prop-types"));
var import_react10 = __toESM(require("react"));
var import_components9 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react10.default.createElement(import_components9.View, { className: (0, import_classnames8.default)(rootClassName, className), style: customStyle }, children, dot ? /* @__PURE__ */ import_react10.default.createElement(import_components9.View, { className: "at-badge__dot" }) : val !== "" && /* @__PURE__ */ import_react10.default.createElement(import_components9.View, { className: "at-badge__num" }, val));
}
AtBadge.propTypes = {
  dot: import_prop_types7.default.bool,
  value: import_prop_types7.default.oneOfType([import_prop_types7.default.string, import_prop_types7.default.number]),
  maxValue: import_prop_types7.default.number,
  customStyle: import_prop_types7.default.oneOfType([import_prop_types7.default.object, import_prop_types7.default.string]),
  className: import_prop_types7.default.oneOfType([import_prop_types7.default.array, import_prop_types7.default.string])
};

// src/components/button/index.tsx
var import_classnames9 = __toESM(require("classnames"));
var import_prop_types8 = __toESM(require("prop-types"));
var import_react11 = __toESM(require("react"));
var import_components10 = require("@tarojs/components");
var import_taro3 = __toESM(require("@tarojs/taro"));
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
  const isWEB = import_taro3.default.getEnv() === import_taro3.default.ENV_TYPE.WEB;
  const isWEAPP = import_taro3.default.getEnv() === import_taro3.default.ENV_TYPE.WEAPP;
  const isALIPAY = import_taro3.default.getEnv() === import_taro3.default.ENV_TYPE.ALIPAY;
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
    loadingComponent = /* @__PURE__ */ import_react11.default.createElement(import_components10.View, { className: "at-button__icon" }, /* @__PURE__ */ import_react11.default.createElement(loading_default, { color: loadingColor, size: loadingSize }));
    rootClassName.push("at-button--icon");
  }
  const webButton = /* @__PURE__ */ import_react11.default.createElement(
    import_components10.Button,
    {
      className: "at-button__wxbutton",
      lang,
      formType
    }
  );
  const button = /* @__PURE__ */ import_react11.default.createElement(
    import_components10.Button,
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
  return /* @__PURE__ */ import_react11.default.createElement(
    import_components10.View,
    {
      className: (0, import_classnames9.default)(rootClassName, classObject, className),
      style: customStyle,
      onClick: handleClick
    },
    isWEB && !disabled && webButton,
    isWEAPP && !disabled && button,
    isALIPAY && !disabled && button,
    loadingComponent,
    /* @__PURE__ */ import_react11.default.createElement(import_components10.View, { className: "at-button__text" }, children)
  );
}
AtButton.propTypes = {
  size: import_prop_types8.default.oneOf(["normal", "small"]),
  type: import_prop_types8.default.oneOf(["primary", "secondary", ""]),
  circle: import_prop_types8.default.bool,
  full: import_prop_types8.default.bool,
  loading: import_prop_types8.default.bool,
  disabled: import_prop_types8.default.bool,
  onClick: import_prop_types8.default.func,
  customStyle: import_prop_types8.default.oneOfType([import_prop_types8.default.object, import_prop_types8.default.string]),
  formType: import_prop_types8.default.oneOf(["submit", "reset", ""]),
  openType: import_prop_types8.default.oneOf([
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
  lang: import_prop_types8.default.string,
  sessionFrom: import_prop_types8.default.string,
  sendMessageTitle: import_prop_types8.default.string,
  sendMessagePath: import_prop_types8.default.string,
  sendMessageImg: import_prop_types8.default.string,
  showMessageCard: import_prop_types8.default.bool,
  appParameter: import_prop_types8.default.string,
  onGetUserInfo: import_prop_types8.default.func,
  onContact: import_prop_types8.default.func,
  onGetPhoneNumber: import_prop_types8.default.func,
  onError: import_prop_types8.default.func,
  onOpenSetting: import_prop_types8.default.func
};
var button_default = AtButton;

// src/components/card/index.tsx
var import_classnames10 = __toESM(require("classnames"));
var import_prop_types9 = __toESM(require("prop-types"));
var import_react12 = __toESM(require("react"));
var import_components11 = require("@tarojs/components");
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
  const rootClass = (0, import_classnames10.default)(
    "at-card",
    {
      "at-card--full": isFull
    },
    className
  );
  const iconClass = (0, import_classnames10.default)({
    "at-icon": true,
    [`at-icon-${icon && icon.value}`]: icon && icon.value,
    "at-card__header-icon": true
  });
  const iconStyle = {
    color: icon && icon.color || "",
    fontSize: icon && `${icon.size}px` || ""
  };
  return /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { onClick: handleClick, className: rootClass }, /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { className: "at-card__header" }, thumb && /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { className: "at-card__header-thumb" }, /* @__PURE__ */ import_react12.default.createElement(
    import_components11.Image,
    {
      className: "at-card__header-thumb-info",
      mode: "scaleToFill",
      src: thumb
    }
  )), renderIcon || "", !thumb && icon && icon.value && /* @__PURE__ */ import_react12.default.createElement(import_components11.Text, { className: iconClass, style: iconStyle }), /* @__PURE__ */ import_react12.default.createElement(import_components11.Text, { className: "at-card__header-title" }, title), extra && /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { style: __spreadValues({}, extraStyle), className: "at-card__header-extra" }, extra)), /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { className: "at-card__content" }, /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { className: "at-card__content-info" }, children), note && /* @__PURE__ */ import_react12.default.createElement(import_components11.View, { className: "at-card__content-note" }, note)));
}
AtCard.propTypes = {
  note: import_prop_types9.default.string,
  isFull: import_prop_types9.default.bool,
  thumb: import_prop_types9.default.string,
  title: import_prop_types9.default.string,
  extra: import_prop_types9.default.oneOfType([import_prop_types9.default.string, import_prop_types9.default.element]),
  icon: import_prop_types9.default.object,
  onClick: import_prop_types9.default.func,
  renderIcon: import_prop_types9.default.oneOfType([import_prop_types9.default.string, import_prop_types9.default.element]),
  extraStyle: import_prop_types9.default.object
  // 自定义extra样式
};

// src/components/checkbox/index.tsx
var import_classnames11 = __toESM(require("classnames"));
var import_prop_types10 = __toESM(require("prop-types"));
var import_react13 = __toESM(require("react"));
var import_components12 = require("@tarojs/components");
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
  const rootCls = (0, import_classnames11.default)("at-checkbox", className);
  return /* @__PURE__ */ import_react13.default.createElement(import_components12.View, { className: rootCls, style: customStyle }, options.map((option) => {
    const { value, disabled, label, desc } = option;
    const optionCls = (0, import_classnames11.default)("at-checkbox__option", {
      "at-checkbox__option--disabled": disabled,
      "at-checkbox__option--selected": selectedList.includes(value)
    });
    return /* @__PURE__ */ import_react13.default.createElement(
      import_components12.View,
      {
        className: optionCls,
        key: value,
        onClick: () => handleClick(option)
      },
      /* @__PURE__ */ import_react13.default.createElement(import_components12.View, { className: "at-checkbox__option-wrap" }, /* @__PURE__ */ import_react13.default.createElement(import_components12.View, { className: "at-checkbox__option-cnt" }, /* @__PURE__ */ import_react13.default.createElement(import_components12.View, { className: "at-checkbox__icon-cnt" }, /* @__PURE__ */ import_react13.default.createElement(import_components12.Text, { className: "at-icon at-icon-check" })), /* @__PURE__ */ import_react13.default.createElement(import_components12.View, { className: "at-checkbox__title" }, label)), desc && /* @__PURE__ */ import_react13.default.createElement(import_components12.View, { className: "at-checkbox__desc" }, desc))
    );
  }));
}
AtCheckbox.propTypes = {
  customStyle: import_prop_types10.default.oneOfType([import_prop_types10.default.object, import_prop_types10.default.string]),
  className: import_prop_types10.default.oneOfType([import_prop_types10.default.array, import_prop_types10.default.string]),
  options: import_prop_types10.default.array,
  selectedList: import_prop_types10.default.array,
  onChange: import_prop_types10.default.func
};
var checkbox_default = AtCheckbox;

// src/components/drawer/index.tsx
var import_classnames14 = __toESM(require("classnames"));
var import_prop_types13 = __toESM(require("prop-types"));
var import_react16 = __toESM(require("react"));
var import_components15 = require("@tarojs/components");

// src/components/list/index.tsx
var import_classnames12 = __toESM(require("classnames"));
var import_prop_types11 = __toESM(require("prop-types"));
var import_react14 = __toESM(require("react"));
var import_components13 = require("@tarojs/components");
function AtList({
  hasBorder = true,
  className,
  children
}) {
  const rootClass = (0, import_classnames12.default)(
    "at-list",
    {
      "at-list--no-border": !hasBorder
    },
    className
  );
  return /* @__PURE__ */ import_react14.default.createElement(import_components13.View, { className: rootClass }, children);
}
AtList.propTypes = {
  hasBorder: import_prop_types11.default.bool
};
var list_default = AtList;

// src/components/list/item/index.tsx
var import_classnames13 = __toESM(require("classnames"));
var import_prop_types12 = __toESM(require("prop-types"));
var import_react15 = __toESM(require("react"));
var import_components14 = require("@tarojs/components");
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
  const rootClass = (0, import_classnames13.default)(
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
      return /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-icon" }, icon);
    } else if (iconInfo == null ? void 0 : iconInfo.value) {
      const iconClass = (0, import_classnames13.default)(
        iconInfo && iconInfo.prefixClass || "at-icon",
        {
          [`${iconInfo && iconInfo.prefixClass || "at-icon"}-${iconInfo && iconInfo.value}`]: iconInfo && iconInfo.value
        },
        iconInfo && iconInfo.className
      );
      return /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "at-list__item-icon item-icon" }, /* @__PURE__ */ import_react15.default.createElement(
        import_components14.Text,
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
      return /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "at-list__item-thumb item-thumb" }, /* @__PURE__ */ import_react15.default.createElement(import_components14.Image, { className: "item-thumb__info", mode: "scaleToFill", src: thumb }));
    }
  };
  return /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: rootClass, onClick: handleClick }, /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "at-list__item-container" }, renderIcon(), /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "at-list__item-content item-content" }, /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-content__info" }, /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-content__info-title" }, title), note && /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-content__info-note" }, note))), /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "at-list__item-extra item-extra" }, extraText && /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-extra__info" }, extraText), extraThumb && !extraText && /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-extra__image" }, /* @__PURE__ */ import_react15.default.createElement(
    import_components14.Image,
    {
      className: "item-extra__image-info",
      mode: "aspectFit",
      src: extraThumb
    }
  )), isSwitch && !extraThumb && !extraText && /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-extra__switch", onClick: handleSwitchClick }, /* @__PURE__ */ import_react15.default.createElement(
    import_components14.Switch,
    {
      color: switchColor,
      disabled,
      checked: switchIsCheck,
      onChange: handleSwitchChange
    }
  )), arrow ? /* @__PURE__ */ import_react15.default.createElement(import_components14.View, { className: "item-extra__icon" }, /* @__PURE__ */ import_react15.default.createElement(
    import_components14.Text,
    {
      className: `at-icon item-extra__icon-arrow at-icon-chevron-${arrow}`
    }
  )) : null)));
}
AtListItem.propTypes = {
  note: import_prop_types12.default.oneOfType([import_prop_types12.default.string, import_prop_types12.default.element]),
  disabled: import_prop_types12.default.bool,
  title: import_prop_types12.default.oneOfType([import_prop_types12.default.string, import_prop_types12.default.element]),
  thumb: import_prop_types12.default.string,
  onClick: import_prop_types12.default.func,
  isSwitch: import_prop_types12.default.bool,
  hasBorder: import_prop_types12.default.bool,
  switchColor: import_prop_types12.default.string,
  switchIsCheck: import_prop_types12.default.bool,
  extraText: import_prop_types12.default.oneOfType([import_prop_types12.default.string, import_prop_types12.default.element]),
  extraThumb: import_prop_types12.default.string,
  onSwitchChange: import_prop_types12.default.func,
  arrow: import_prop_types12.default.oneOf(["up", "down", "right"]),
  iconInfo: import_prop_types12.default.shape({
    size: import_prop_types12.default.number,
    value: import_prop_types12.default.string,
    color: import_prop_types12.default.string,
    prefixClass: import_prop_types12.default.string,
    customStyle: import_prop_types12.default.oneOfType([import_prop_types12.default.object, import_prop_types12.default.string]),
    className: import_prop_types12.default.oneOfType([import_prop_types12.default.array, import_prop_types12.default.string])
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
  const [animShow, setAnimShow] = (0, import_react16.useState)(false);
  const [_show, setShow] = (0, import_react16.useState)(show);
  const showStateRef = (0, import_react16.useRef)(show);
  const isMountRef = (0, import_react16.useRef)(true);
  const hideTimerRef = (0, import_react16.useRef)();
  const showTimerRef = (0, import_react16.useRef)();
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
  (0, import_react16.useEffect)(() => {
    showStateRef.current = _show;
  }, [_show]);
  (0, import_react16.useEffect)(() => {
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
  (0, import_react16.useEffect)(() => {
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
  return _show ? /* @__PURE__ */ import_react16.default.createElement(import_components15.View, { className: (0, import_classnames14.default)(["at-drawer"], classObject, className) }, /* @__PURE__ */ import_react16.default.createElement(
    import_components15.View,
    {
      className: "at-drawer__mask",
      style: maskStyle,
      onClick: onMaskClick,
      onTouchMove: onMaskTouchMove,
      catchMove: true
    }
  ), /* @__PURE__ */ import_react16.default.createElement(import_components15.View, { className: "at-drawer__content", style: listStyle }, !!items && items.length ? /* @__PURE__ */ import_react16.default.createElement(list_default, null, items.map((name, index) => /* @__PURE__ */ import_react16.default.createElement(
    item_default2,
    {
      key: `${name}-${index}`,
      "data-index": index,
      onClick: () => onItemClickHandler(index),
      title: name,
      arrow: "right"
    }
  ))) : children)) : /* @__PURE__ */ import_react16.default.createElement(import_components15.View, null);
}
AtDrawer.propTypes = {
  show: import_prop_types13.default.bool,
  mask: import_prop_types13.default.bool,
  width: import_prop_types13.default.string,
  items: import_prop_types13.default.arrayOf(import_prop_types13.default.string),
  onItemClick: import_prop_types13.default.func,
  onClose: import_prop_types13.default.func
};
var drawer_default = AtDrawer;

// src/components/float-layout/index.tsx
var import_classnames15 = __toESM(require("classnames"));
var import_prop_types14 = __toESM(require("prop-types"));
var import_react17 = __toESM(require("react"));
var import_components16 = require("@tarojs/components");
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
  const [_isOpened, setIsOpened] = (0, import_react17.useState)(isOpened);
  const prevIsOpenedPropRef = (0, import_react17.useRef)(isOpened);
  (0, import_react17.useEffect)(() => {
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
  const rootClass = (0, import_classnames15.default)(
    "at-float-layout",
    {
      "at-float-layout--active": _isOpened,
      "at-float-layout--top": position === "top"
    },
    className
  );
  return /* @__PURE__ */ import_react17.default.createElement(import_components16.View, { className: rootClass, onTouchMove: handleTouchMove }, /* @__PURE__ */ import_react17.default.createElement(import_components16.View, { onClick: handleOverlayClick, className: "at-float-layout__overlay" }), /* @__PURE__ */ import_react17.default.createElement(import_components16.View, { className: "at-float-layout__container layout" }, title ? /* @__PURE__ */ import_react17.default.createElement(import_components16.View, { className: "layout-header" }, /* @__PURE__ */ import_react17.default.createElement(import_components16.Text, { className: "layout-header__title" }, title), /* @__PURE__ */ import_react17.default.createElement(import_components16.View, { className: "layout-header__btn-close", onClick: close })) : null, /* @__PURE__ */ import_react17.default.createElement(import_components16.View, { className: "layout-body" }, /* @__PURE__ */ import_react17.default.createElement(
    import_components16.ScrollView,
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
  title: import_prop_types14.default.string,
  isOpened: import_prop_types14.default.bool,
  scrollY: import_prop_types14.default.bool,
  scrollX: import_prop_types14.default.bool,
  scrollTop: import_prop_types14.default.number,
  scrollLeft: import_prop_types14.default.number,
  upperThreshold: import_prop_types14.default.number,
  lowerThreshold: import_prop_types14.default.number,
  scrollWithAnimation: import_prop_types14.default.bool,
  closeOnClickOverlay: import_prop_types14.default.bool,
  position: import_prop_types14.default.oneOf(["top", "bottom"]),
  onClose: import_prop_types14.default.func,
  onScroll: import_prop_types14.default.func,
  onScrollToLower: import_prop_types14.default.func,
  onScrollToUpper: import_prop_types14.default.func
};
var float_layout_default = AtFloatLayout;

// src/components/form/index.tsx
var import_classnames16 = __toESM(require("classnames"));
var import_prop_types15 = __toESM(require("prop-types"));
var import_react18 = __toESM(require("react"));
var import_components17 = require("@tarojs/components");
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
  const rootCls = (0, import_classnames16.default)("at-form", className);
  return /* @__PURE__ */ import_react18.default.createElement(
    import_components17.Form,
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
  customStyle: import_prop_types15.default.oneOfType([import_prop_types15.default.object, import_prop_types15.default.string]),
  className: import_prop_types15.default.oneOfType([import_prop_types15.default.array, import_prop_types15.default.string]),
  reportSubmit: import_prop_types15.default.bool,
  onSubmit: import_prop_types15.default.func,
  onReset: import_prop_types15.default.func
};
var form_default = AtForm;

// src/components/grid/index.tsx
var import_classnames17 = __toESM(require("classnames"));
var import_chunk = __toESM(require("lodash/chunk"));
var import_prop_types16 = __toESM(require("prop-types"));
var import_react19 = __toESM(require("react"));
var import_components18 = require("@tarojs/components");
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
  const gridGroup = (0, import_chunk.default)(data, columnNum);
  const bodyClass = (0, import_classnames17.default)(
    ["at-grid__flex-item", "at-grid-item", `at-grid-item--${mode}`],
    {
      "at-grid-item--no-border": !hasBorder
    }
  );
  return /* @__PURE__ */ import_react19.default.createElement(import_components18.View, { className: (0, import_classnames17.default)("at-grid", className) }, gridGroup.map((item, i) => /* @__PURE__ */ import_react19.default.createElement(import_components18.View, { className: "at-grid__flex", key: `at-grid-group-${i}` }, item.map((childItem, index) => /* @__PURE__ */ import_react19.default.createElement(
    import_components18.View,
    {
      key: `at-grid-item-${index}`,
      className: (0, import_classnames17.default)(bodyClass, {
        "at-grid-item--last": index === columnNum - 1
      }),
      onClick: (event) => handleClick(childItem, index, i, event),
      style: {
        flex: `0 0 ${100 / columnNum}%`
      }
    },
    /* @__PURE__ */ import_react19.default.createElement(import_components18.View, { className: "at-grid-item__content" }, /* @__PURE__ */ import_react19.default.createElement(import_components18.View, { className: "at-grid-item__content-inner" }, /* @__PURE__ */ import_react19.default.createElement(import_components18.View, { className: "content-inner__icon" }, childItem.image && /* @__PURE__ */ import_react19.default.createElement(
      import_components18.Image,
      {
        className: "content-inner__img",
        src: childItem.image,
        mode: "scaleToFill"
      }
    ), childItem.iconInfo && !childItem.image && /* @__PURE__ */ import_react19.default.createElement(
      import_components18.Text,
      {
        className: (0, import_classnames17.default)(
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
    )), /* @__PURE__ */ import_react19.default.createElement(import_components18.Text, { className: "content-inner__text" }, childItem.value)))
  )))));
}
AtGrid.propTypes = {
  mode: import_prop_types16.default.string,
  onClick: import_prop_types16.default.func,
  hasBorder: import_prop_types16.default.bool,
  columnNum: import_prop_types16.default.number,
  data: import_prop_types16.default.arrayOf(
    import_prop_types16.default.shape({
      image: import_prop_types16.default.string,
      value: import_prop_types16.default.string,
      iconInfo: import_prop_types16.default.shape({
        size: import_prop_types16.default.number,
        value: import_prop_types16.default.string,
        color: import_prop_types16.default.string,
        prefixClass: import_prop_types16.default.string,
        customStyle: import_prop_types16.default.oneOfType([import_prop_types16.default.object, import_prop_types16.default.string]),
        className: import_prop_types16.default.oneOfType([import_prop_types16.default.array, import_prop_types16.default.string])
      })
    })
  )
};
var grid_default = AtGrid;

// src/components/icon/index.tsx
var import_classnames18 = __toESM(require("classnames"));
var import_prop_types17 = __toESM(require("prop-types"));
var import_react20 = __toESM(require("react"));
var import_components19 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react20.default.createElement(
    import_components19.Text,
    {
      className: (0, import_classnames18.default)(prefixClass, iconName, className),
      style: mergeStyle(rootStyle, customStyle),
      onClick: handleClick
    }
  );
}
AtIcon.propTypes = {
  customStyle: import_prop_types17.default.oneOfType([import_prop_types17.default.object, import_prop_types17.default.string]),
  className: import_prop_types17.default.oneOfType([import_prop_types17.default.array, import_prop_types17.default.string]),
  prefixClass: import_prop_types17.default.string,
  value: import_prop_types17.default.string,
  color: import_prop_types17.default.string,
  size: import_prop_types17.default.oneOfType([import_prop_types17.default.string, import_prop_types17.default.number]),
  onClick: import_prop_types17.default.func
};

// src/components/input/index.tsx
var import_classnames19 = __toESM(require("classnames"));
var import_prop_types18 = __toESM(require("prop-types"));
var import_react21 = __toESM(require("react"));
var import_components20 = require("@tarojs/components");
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
  const inputClearing = (0, import_react21.useRef)(false);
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
  const rootCls = (0, import_classnames19.default)(
    "at-input",
    {
      "at-input--without-border": !border
    },
    className
  );
  const containerCls = (0, import_classnames19.default)("at-input__container", {
    "at-input--error": error,
    "at-input--disabled": inputDisabled
  });
  const overlayCls = (0, import_classnames19.default)("at-input__overlay", {
    "at-input__overlay--hidden": !inputDisabled
  });
  const placeholderCls = (0, import_classnames19.default)("placeholder", placeholderClass);
  return /* @__PURE__ */ import_react21.default.createElement(import_components20.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react21.default.createElement(import_components20.View, { className: containerCls }, /* @__PURE__ */ import_react21.default.createElement(import_components20.View, { className: overlayCls, onClick: handleClick }), title && /* @__PURE__ */ import_react21.default.createElement(
    import_components20.Label,
    {
      className: `at-input__title ${required && "at-input__title--required"}`,
      for: name
    },
    title
  ), /* @__PURE__ */ import_react21.default.createElement(
    import_components20.Input,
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
  ), clear && value && /* @__PURE__ */ import_react21.default.createElement(import_components20.View, { className: "at-input__icon", onTouchEnd: handleClearValue }, /* @__PURE__ */ import_react21.default.createElement(import_components20.Text, { className: "at-icon at-icon-close-circle at-input__icon-close" })), error && /* @__PURE__ */ import_react21.default.createElement(import_components20.View, { className: "at-input__icon", onTouchStart: handleErrorClick }, /* @__PURE__ */ import_react21.default.createElement(import_components20.Text, { className: "at-icon at-icon-alert-circle at-input__icon-alert" })), /* @__PURE__ */ import_react21.default.createElement(import_components20.View, { className: "at-input__children" }, children)));
}
AtInput.propTypes = {
  className: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.array]),
  customStyle: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.object]),
  value: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  name: import_prop_types18.default.string,
  placeholder: import_prop_types18.default.string,
  placeholderStyle: import_prop_types18.default.string,
  placeholderClass: import_prop_types18.default.string,
  title: import_prop_types18.default.string,
  confirmType: import_prop_types18.default.string,
  cursor: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  selectionStart: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  selectionEnd: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  adjustPosition: import_prop_types18.default.bool,
  cursorSpacing: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  maxlength: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  maxLength: import_prop_types18.default.oneOfType([import_prop_types18.default.string, import_prop_types18.default.number]),
  type: import_prop_types18.default.string,
  disabled: import_prop_types18.default.bool,
  border: import_prop_types18.default.bool,
  editable: import_prop_types18.default.bool,
  error: import_prop_types18.default.bool,
  clear: import_prop_types18.default.bool,
  autoFocus: import_prop_types18.default.bool,
  focus: import_prop_types18.default.bool,
  onChange: import_prop_types18.default.func,
  onFocus: import_prop_types18.default.func,
  onBlur: import_prop_types18.default.func,
  onConfirm: import_prop_types18.default.func,
  onErrorClick: import_prop_types18.default.func,
  onClick: import_prop_types18.default.func,
  required: import_prop_types18.default.bool
};
var input_default = AtInput;

// src/components/input-number/index.tsx
var import_classnames20 = __toESM(require("classnames"));
var import_toString = __toESM(require("lodash/toString"));
var import_prop_types19 = __toESM(require("prop-types"));
var import_react22 = __toESM(require("react"));
var import_components21 = require("@tarojs/components");
function addNum(num1, num2) {
  let sq1, sq2;
  try {
    sq1 = (0, import_toString.default)(num1).split(".")[1].length;
  } catch (e) {
    sq1 = 0;
  }
  try {
    sq2 = (0, import_toString.default)(num2).split(".")[1].length;
  } catch (e) {
    sq2 = 0;
  }
  const m = Math.pow(10, Math.max(sq1, sq2));
  return (Math.round(num1 * m) + Math.round(num2 * m)) / m;
}
function parseValue(num) {
  if (num === "") return "0";
  const numStr = (0, import_toString.default)(num);
  if (numStr.indexOf("0") === 0 && numStr.indexOf(".") === -1) {
    return (0, import_toString.default)(parseFloat(num));
  }
  return (0, import_toString.default)(num);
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
  const rootCls = (0, import_classnames20.default)(
    "at-input-number",
    {
      "at-input-number--lg": size === "large"
    },
    className
  );
  const minusBtnCls = (0, import_classnames20.default)("at-input-number__btn", {
    "at-input-number--disabled": inputValue !== null && inputValue <= min || disabled
  });
  const plusBtnCls = (0, import_classnames20.default)("at-input-number__btn", {
    "at-input-number--disabled": inputValue !== null && inputValue >= max || disabled
  });
  return /* @__PURE__ */ import_react22.default.createElement(import_components21.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react22.default.createElement(
    import_components21.View,
    {
      className: minusBtnCls,
      onClick: (e) => handleClick("minus", e)
    },
    /* @__PURE__ */ import_react22.default.createElement(import_components21.Text, { className: "at-icon at-icon-subtract at-input-number__btn-subtract" })
  ), /* @__PURE__ */ import_react22.default.createElement(
    import_components21.Input,
    {
      className: "at-input-number__input",
      style: inputStyle,
      type,
      value: inputValue !== null ? String(inputValue) : "",
      disabled: disabledInput || disabled,
      onInput: handleInput,
      onBlur: handleBlur
    }
  ), /* @__PURE__ */ import_react22.default.createElement(
    import_components21.View,
    {
      className: plusBtnCls,
      onClick: (e) => handleClick("plus", e)
    },
    /* @__PURE__ */ import_react22.default.createElement(import_components21.Text, { className: "at-icon at-icon-add at-input-number__btn-add" })
  ));
}
AtInputNumber.propTypes = {
  customStyle: import_prop_types19.default.oneOfType([import_prop_types19.default.object, import_prop_types19.default.string]),
  className: import_prop_types19.default.oneOfType([import_prop_types19.default.array, import_prop_types19.default.string]),
  value: import_prop_types19.default.oneOfType([import_prop_types19.default.number, import_prop_types19.default.string]),
  type: import_prop_types19.default.oneOf(["number", "digit"]),
  disabled: import_prop_types19.default.bool,
  width: import_prop_types19.default.number,
  min: import_prop_types19.default.number,
  max: import_prop_types19.default.number,
  step: import_prop_types19.default.number,
  size: import_prop_types19.default.oneOf(["normal", "large"]),
  disabledInput: import_prop_types19.default.bool,
  changeOnBlur: import_prop_types19.default.bool,
  onChange: import_prop_types19.default.func,
  onBlur: import_prop_types19.default.func,
  onErrorInput: import_prop_types19.default.func
};
var input_number_default = AtInputNumber;

// src/components/modal/index.tsx
var import_classnames24 = __toESM(require("classnames"));
var import_prop_types21 = __toESM(require("prop-types"));
var import_react26 = __toESM(require("react"));
var import_components25 = require("@tarojs/components");
var import_taro4 = __toESM(require("@tarojs/taro"));

// src/components/modal/action/index.tsx
var import_classnames21 = __toESM(require("classnames"));
var import_prop_types20 = __toESM(require("prop-types"));
var import_react23 = __toESM(require("react"));
var import_components22 = require("@tarojs/components");
function AtModalAction({
  isSimple = false,
  className,
  children
}) {
  const rootClass = (0, import_classnames21.default)(
    "at-modal__footer",
    {
      "at-modal__footer--simple": isSimple
    },
    className
  );
  return /* @__PURE__ */ import_react23.default.createElement(import_components22.View, { className: rootClass }, /* @__PURE__ */ import_react23.default.createElement(import_components22.View, { className: "at-modal__action" }, children));
}
AtModalAction.propTypes = {
  isSimple: import_prop_types20.default.bool
};
var action_default = AtModalAction;

// src/components/modal/content/index.tsx
var import_classnames22 = __toESM(require("classnames"));
var import_react24 = __toESM(require("react"));
var import_components23 = require("@tarojs/components");
function AtModalContent({
  className,
  children
}) {
  const rootClass = (0, import_classnames22.default)("at-modal__content", className);
  return /* @__PURE__ */ import_react24.default.createElement(import_components23.ScrollView, { scrollY: true, className: rootClass }, children);
}
var content_default = AtModalContent;

// src/components/modal/header/index.tsx
var import_classnames23 = __toESM(require("classnames"));
var import_react25 = __toESM(require("react"));
var import_components24 = require("@tarojs/components");
function AtModalHeader({
  className,
  children
}) {
  const rootClass = (0, import_classnames23.default)("at-modal__header", className);
  return /* @__PURE__ */ import_react25.default.createElement(import_components24.View, { className: rootClass }, children);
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
  const [_isOpened, setIsOpened] = (0, import_react26.useState)(isOpened);
  const prevIsOpenedPropRef = (0, import_react26.useRef)(isOpened);
  const isWEB = import_taro4.default.getEnv() === import_taro4.default.ENV_TYPE.WEB;
  (0, import_react26.useEffect)(() => {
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
  const rootClass = (0, import_classnames24.default)(
    "at-modal",
    {
      "at-modal--active": _isOpened
    },
    className
  );
  if (title || content) {
    const isRenderAction = cancelText || confirmText;
    return /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { className: rootClass }, /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { onClick: handleClickOverlay, className: "at-modal__overlay" }), /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { className: "at-modal__container" }, title && /* @__PURE__ */ import_react26.default.createElement(header_default2, null, /* @__PURE__ */ import_react26.default.createElement(import_components25.Text, null, title)), content && /* @__PURE__ */ import_react26.default.createElement(content_default, null, /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { className: "content-simple" }, isWEB ? /* @__PURE__ */ import_react26.default.createElement(
      import_components25.Text,
      {
        dangerouslySetInnerHTML: {
          __html: content.replace(/\\n/g, "<br/>")
        }
      }
    ) : /* @__PURE__ */ import_react26.default.createElement(import_components25.Text, null, content))), isRenderAction && /* @__PURE__ */ import_react26.default.createElement(action_default, { isSimple: true }, cancelText && /* @__PURE__ */ import_react26.default.createElement(import_components25.Button, { onClick: handleCancel }, cancelText), confirmText && /* @__PURE__ */ import_react26.default.createElement(import_components25.Button, { onClick: handleConfirm }, confirmText))));
  }
  return /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { onTouchMove: handleTouchMove, className: rootClass }, /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { className: "at-modal__overlay", onClick: handleClickOverlay }), /* @__PURE__ */ import_react26.default.createElement(import_components25.View, { className: "at-modal__container" }, children));
}
AtModal.propTypes = {
  title: import_prop_types21.default.string,
  isOpened: import_prop_types21.default.bool,
  onCancel: import_prop_types21.default.func,
  onConfirm: import_prop_types21.default.func,
  onClose: import_prop_types21.default.func,
  content: import_prop_types21.default.string,
  closeOnClickOverlay: import_prop_types21.default.bool,
  cancelText: import_prop_types21.default.string,
  confirmText: import_prop_types21.default.string
};
var modal_default = AtModal;

// src/components/nav-bar/index.tsx
var import_classnames25 = __toESM(require("classnames"));
var import_prop_types22 = __toESM(require("prop-types"));
var import_react27 = __toESM(require("react"));
var import_components26 = require("@tarojs/components");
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
  const leftIconClass = (0, import_classnames25.default)(
    leftIconInfo.prefixClass,
    {
      [`${leftIconInfo.prefixClass}-${leftIconInfo.value}`]: leftIconInfo.value
    },
    leftIconInfo.className
  );
  const rightFirstIconInfo = rightFirstIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), rightFirstIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: rightFirstIconType });
  const rightFirstIconClass = (0, import_classnames25.default)(
    rightFirstIconInfo.prefixClass,
    {
      [`${rightFirstIconInfo.prefixClass}-${rightFirstIconInfo.value}`]: rightFirstIconInfo.value
    },
    rightFirstIconInfo.className
  );
  const rightSecondIconInfo = rightSecondIconType instanceof Object ? __spreadValues(__spreadValues({}, defaultIconInfo), rightSecondIconType) : __spreadProps(__spreadValues({}, defaultIconInfo), { value: rightSecondIconType });
  const rightSecondIconClass = (0, import_classnames25.default)(
    rightSecondIconInfo.prefixClass,
    {
      [`${rightSecondIconInfo.prefixClass}-${rightSecondIconInfo.value}`]: rightSecondIconInfo.value
    },
    rightSecondIconInfo.className
  );
  return /* @__PURE__ */ import_react27.default.createElement(
    import_components26.View,
    {
      className: (0, import_classnames25.default)(
        {
          "at-nav-bar": true,
          "at-nav-bar--fixed": fixed,
          "at-nav-bar--no-border": !border
        },
        className
      ),
      style: customStyle
    },
    /* @__PURE__ */ import_react27.default.createElement(
      import_components26.View,
      {
        className: "at-nav-bar__left-view",
        onClick: handleClickLeftView,
        style: linkStyle
      },
      leftIconType && /* @__PURE__ */ import_react27.default.createElement(
        import_components26.Text,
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
      /* @__PURE__ */ import_react27.default.createElement(import_components26.Text, { className: "at-nav-bar__text" }, leftText)
    ),
    /* @__PURE__ */ import_react27.default.createElement(import_components26.View, { className: "at-nav-bar__title", onClick: handleClickTitle }, title || children),
    /* @__PURE__ */ import_react27.default.createElement(import_components26.View, { className: "at-nav-bar__right-view" }, /* @__PURE__ */ import_react27.default.createElement(
      import_components26.View,
      {
        className: (0, import_classnames25.default)({
          "at-nav-bar__container": true,
          "at-nav-bar__container--hide": !rightSecondIconType
        }),
        style: linkStyle,
        onClick: handleClickNd
      },
      rightSecondIconType && /* @__PURE__ */ import_react27.default.createElement(
        import_components26.Text,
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
    ), /* @__PURE__ */ import_react27.default.createElement(
      import_components26.View,
      {
        className: (0, import_classnames25.default)({
          "at-nav-bar__container": true,
          "at-nav-bar__container--hide": !rightFirstIconType
        }),
        style: linkStyle,
        onClick: handleClickSt
      },
      rightFirstIconType && /* @__PURE__ */ import_react27.default.createElement(
        import_components26.Text,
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
  customStyle: import_prop_types22.default.oneOfType([import_prop_types22.default.object, import_prop_types22.default.string]),
  className: import_prop_types22.default.oneOfType([import_prop_types22.default.array, import_prop_types22.default.string]),
  fixed: import_prop_types22.default.bool,
  border: import_prop_types22.default.bool,
  color: import_prop_types22.default.string,
  leftIconType: import_prop_types22.default.oneOfType([import_prop_types22.default.string, import_prop_types22.default.object]),
  leftText: import_prop_types22.default.string,
  title: import_prop_types22.default.string,
  rightFirstIconType: import_prop_types22.default.oneOfType([import_prop_types22.default.string, import_prop_types22.default.object]),
  rightSecondIconType: import_prop_types22.default.oneOfType([
    import_prop_types22.default.string,
    import_prop_types22.default.object
  ]),
  onClickLeftIcon: import_prop_types22.default.func,
  onClickRgIconSt: import_prop_types22.default.func,
  onClickRgIconNd: import_prop_types22.default.func,
  onClickTitle: import_prop_types22.default.func
};
var nav_bar_default = AtNavBar;

// src/components/noticebar/index.tsx
var import_classnames26 = __toESM(require("classnames"));
var import_prop_types23 = __toESM(require("prop-types"));
var import_react30 = __toESM(require("react"));
var import_components27 = require("@tarojs/components");
var import_taro5 = __toESM(require("@tarojs/taro"));

// src/hooks/useComponentLocale.ts
var import_react29 = require("react");

// src/components/config-provider/context.ts
var import_react28 = require("react");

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
var ConfigContext = (0, import_react28.createContext)({
  locale: defaultLocale
});

// src/hooks/useComponentLocale.ts
function useComponentLocale(component) {
  var _a;
  const { locale } = (0, import_react29.useContext)(ConfigContext);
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
  const [show, setShow] = (0, import_react30.useState)(true);
  const [animElemId] = (0, import_react30.useState)(
    () => `J_${Math.ceil(Math.random() * 1e6).toString(36)}`
  );
  const [animationData, setAnimationData] = (0, import_react30.useState)({
    actions: [{}]
  });
  const [dura, setDura] = (0, import_react30.useState)(0);
  const isWEAPP = import_taro5.default.getEnv() === import_taro5.default.ENV_TYPE.WEAPP;
  const isALIPAY = import_taro5.default.getEnv() === import_taro5.default.ENV_TYPE.ALIPAY;
  const isWEB = import_taro5.default.getEnv() === import_taro5.default.ENV_TYPE.WEB;
  const timeoutRef = (0, import_react30.useRef)(null);
  const intervalRef = (0, import_react30.useRef)(null);
  const animElemIdRef = (0, import_react30.useRef)(animElemId);
  const initAnimation = (0, import_react30.useCallback)(() => {
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      if (isWEB) {
        const elem = document.querySelector(`.${animElemIdRef.current}`);
        if (!elem) return;
        const width = elem.getBoundingClientRect().width;
        const animDura = width / +speed;
        setDura(animDura);
      } else if (isWEAPP || isALIPAY) {
        const query = import_taro5.default.createSelectorQuery();
        query.select(`.${animElemIdRef.current}`).boundingClientRect().exec((res) => {
          const queryRes = res[0];
          if (!queryRes) return;
          const { width } = queryRes;
          const animDura = width / +speed;
          const animation = import_taro5.default.createAnimation({
            duration: animDura * 1e3,
            timingFunction: "linear"
          });
          const resetAnimation = import_taro5.default.createAnimation({
            duration: 0,
            timingFunction: "linear"
          });
          const resetOpacityAnimation = import_taro5.default.createAnimation({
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
  (0, import_react30.useEffect)(() => {
    if (!marquee) return;
    initAnimation();
  }, [marquee, initAnimation]);
  (0, import_react30.useEffect)(() => {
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
  return show && /* @__PURE__ */ import_react30.default.createElement(
    import_components27.View,
    {
      className: (0, import_classnames26.default)("at-noticebar", classObject, className),
      style: customStyle
    },
    resolvedClose && /* @__PURE__ */ import_react30.default.createElement(import_components27.View, { className: "at-noticebar__close", onClick: handleClose }, /* @__PURE__ */ import_react30.default.createElement(import_components27.Text, { className: "at-icon at-icon-close" })),
    /* @__PURE__ */ import_react30.default.createElement(import_components27.View, { className: "at-noticebar__content" }, icon && /* @__PURE__ */ import_react30.default.createElement(import_components27.View, { className: "at-noticebar__content-icon" }, /* @__PURE__ */ import_react30.default.createElement(import_components27.Text, { className: (0, import_classnames26.default)(iconClass, iconClass) })), /* @__PURE__ */ import_react30.default.createElement(import_components27.View, { className: "at-noticebar__content-text" }, /* @__PURE__ */ import_react30.default.createElement(
      import_components27.View,
      {
        id: animElemId,
        animation: animationData,
        className: (0, import_classnames26.default)(innerClassName),
        style
      },
      children
    ))),
    resolvedShowMore && /* @__PURE__ */ import_react30.default.createElement(import_components27.View, { className: "at-noticebar__more", onClick: handleGotoMore }, /* @__PURE__ */ import_react30.default.createElement(import_components27.Text, { className: "text" }, resolvedMoreText), /* @__PURE__ */ import_react30.default.createElement(import_components27.View, { className: "at-noticebar__more-icon" }, /* @__PURE__ */ import_react30.default.createElement(import_components27.Text, { className: "at-icon at-icon-chevron-right" })))
  );
}
AtNoticebar.propTypes = {
  close: import_prop_types23.default.bool,
  single: import_prop_types23.default.bool,
  marquee: import_prop_types23.default.bool,
  speed: import_prop_types23.default.number,
  moreText: import_prop_types23.default.string,
  showMore: import_prop_types23.default.bool,
  icon: import_prop_types23.default.string,
  customStyle: import_prop_types23.default.oneOfType([import_prop_types23.default.object, import_prop_types23.default.string]),
  onClose: import_prop_types23.default.func,
  onGotoMore: import_prop_types23.default.func
};
var noticebar_default = AtNoticebar;

// src/components/pagination/index.tsx
var import_classnames27 = __toESM(require("classnames"));
var import_prop_types24 = __toESM(require("prop-types"));
var import_react31 = __toESM(require("react"));
var import_components28 = require("@tarojs/components");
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
  const [currentPage, setCurrentPage] = (0, import_react31.useState)(current || 1);
  const [maxPage, setMaxPage] = (0, import_react31.useState)(initialMaxPage);
  const [, setPickerRange] = (0, import_react31.useState)(() => createPickerRange(initialMaxPage));
  (0, import_react31.useEffect)(() => {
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
  return /* @__PURE__ */ import_react31.default.createElement(
    import_components28.View,
    {
      className: (0, import_classnames27.default)(rootClassName, classObject, className),
      style: customStyle
    },
    /* @__PURE__ */ import_react31.default.createElement(import_components28.View, { className: "at-pagination__btn-prev" }, icon && /* @__PURE__ */ import_react31.default.createElement(button_default, { onClick: onPrev, size: "small", disabled: prevDisabled }, /* @__PURE__ */ import_react31.default.createElement(import_components28.Text, { className: "at-icon at-icon-chevron-left" })), !icon && /* @__PURE__ */ import_react31.default.createElement(button_default, { onClick: onPrev, size: "small", disabled: prevDisabled }, locale.prev)),
    /* @__PURE__ */ import_react31.default.createElement(import_components28.View, { className: "at-pagination__number" }, /* @__PURE__ */ import_react31.default.createElement(import_components28.Text, { className: "at-pagination__number-current" }, currentPage), "/", maxPage),
    /* @__PURE__ */ import_react31.default.createElement(import_components28.View, { className: "at-pagination__btn-next" }, icon && /* @__PURE__ */ import_react31.default.createElement(button_default, { onClick: onNext, size: "small", disabled: nextDisabled }, /* @__PURE__ */ import_react31.default.createElement(import_components28.Text, { className: "at-icon at-icon-chevron-right" })), !icon && /* @__PURE__ */ import_react31.default.createElement(button_default, { onClick: onNext, size: "small", disabled: nextDisabled }, locale.next))
  );
}
AtPagination.propTypes = {
  current: import_prop_types24.default.number,
  total: import_prop_types24.default.number,
  pageSize: import_prop_types24.default.number,
  icon: import_prop_types24.default.bool,
  customStyle: import_prop_types24.default.oneOfType([import_prop_types24.default.object, import_prop_types24.default.string]),
  onPageChange: import_prop_types24.default.func
};
var pagination_default = AtPagination;

// src/components/progress/index.tsx
var import_classnames28 = __toESM(require("classnames"));
var import_prop_types25 = __toESM(require("prop-types"));
var import_react32 = __toESM(require("react"));
var import_components29 = require("@tarojs/components");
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
  const rootClass = (0, import_classnames28.default)(
    "at-progress",
    {
      [`at-progress--${status}`]: !!status
    },
    className
  );
  const iconClass = (0, import_classnames28.default)("at-icon", {
    "at-icon-close-circle": status === "error",
    "at-icon-check-circle": status === "success"
  });
  const progressStyle = {
    width: percent && `${+percent}%`,
    height: strokeWidth && `${+strokeWidth}px`,
    backgroundColor: color
  };
  return /* @__PURE__ */ import_react32.default.createElement(import_components29.View, { className: rootClass }, /* @__PURE__ */ import_react32.default.createElement(import_components29.View, { className: "at-progress__outer" }, /* @__PURE__ */ import_react32.default.createElement(import_components29.View, { className: "at-progress__outer-inner" }, /* @__PURE__ */ import_react32.default.createElement(
    import_components29.View,
    {
      className: "at-progress__outer-inner-background",
      style: progressStyle
    }
  ))), !isHidePercent && /* @__PURE__ */ import_react32.default.createElement(import_components29.View, { className: "at-progress__content" }, !status || status === "progress" ? `${percent}%` : /* @__PURE__ */ import_react32.default.createElement(import_components29.Text, { className: iconClass })));
}
AtProgress.propTypes = {
  color: import_prop_types25.default.string,
  status: import_prop_types25.default.string,
  percent: import_prop_types25.default.number,
  strokeWidth: import_prop_types25.default.number,
  isHidePercent: import_prop_types25.default.bool
};

// src/components/radio/index.tsx
var import_classnames29 = __toESM(require("classnames"));
var import_prop_types26 = __toESM(require("prop-types"));
var import_react33 = __toESM(require("react"));
var import_components30 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react33.default.createElement(import_components30.View, { className: (0, import_classnames29.default)("at-radio", className), style: customStyle }, options.map((option) => /* @__PURE__ */ import_react33.default.createElement(
    import_components30.View,
    {
      key: option.value,
      onClick: (event) => handleClick(option, event),
      className: (0, import_classnames29.default)({
        "at-radio__option": true,
        "at-radio__option--disabled": option.disabled
      })
    },
    /* @__PURE__ */ import_react33.default.createElement(import_components30.View, { className: "at-radio__option-wrap" }, /* @__PURE__ */ import_react33.default.createElement(import_components30.View, { className: "at-radio__option-container" }, /* @__PURE__ */ import_react33.default.createElement(import_components30.View, { className: "at-radio__title" }, option.label), /* @__PURE__ */ import_react33.default.createElement(
      import_components30.View,
      {
        className: (0, import_classnames29.default)({
          "at-radio__icon": true,
          "at-radio__icon--checked": value === option.value
        })
      },
      /* @__PURE__ */ import_react33.default.createElement(import_components30.Text, { className: "at-icon at-icon-check" })
    )), option.desc && /* @__PURE__ */ import_react33.default.createElement(import_components30.View, { className: "at-radio__desc" }, option.desc))
  )));
}
AtRadio.propTypes = {
  customStyle: import_prop_types26.default.oneOfType([import_prop_types26.default.object, import_prop_types26.default.string]),
  className: import_prop_types26.default.oneOfType([import_prop_types26.default.array, import_prop_types26.default.string]),
  value: import_prop_types26.default.string,
  options: import_prop_types26.default.array,
  onClick: import_prop_types26.default.func
};
var radio_default = AtRadio;

// src/components/rate/index.tsx
var import_classnames30 = __toESM(require("classnames"));
var import_prop_types27 = __toESM(require("prop-types"));
var import_react34 = __toESM(require("react"));
var import_components31 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react34.default.createElement(import_components31.View, { className: (0, import_classnames30.default)("at-rate", className), style: customStyle }, classNameArr.map((cls, i) => /* @__PURE__ */ import_react34.default.createElement(
    import_components31.View,
    {
      className: cls,
      key: `at-rate-star-${i}`,
      style: iconStyle,
      onClick: handleClick.bind(null, i + 1)
    },
    /* @__PURE__ */ import_react34.default.createElement(import_components31.Text, { className: "at-icon at-icon-star-2", style: starIconStyle }),
    /* @__PURE__ */ import_react34.default.createElement(import_components31.View, { className: "at-rate__left" }, /* @__PURE__ */ import_react34.default.createElement(
      import_components31.Text,
      {
        className: "at-icon at-icon-star-2",
        style: starIconStyle
      }
    ))
  )));
}
AtRate.propTypes = {
  customStyle: import_prop_types27.default.oneOfType([import_prop_types27.default.object, import_prop_types27.default.string]),
  className: import_prop_types27.default.oneOfType([import_prop_types27.default.array, import_prop_types27.default.string]),
  size: import_prop_types27.default.oneOfType([import_prop_types27.default.string, import_prop_types27.default.number]),
  value: import_prop_types27.default.number,
  max: import_prop_types27.default.number,
  margin: import_prop_types27.default.number,
  onChange: import_prop_types27.default.func
};
var rate_default = AtRate;

// src/components/segmented-control/index.tsx
var import_classnames31 = __toESM(require("classnames"));
var import_prop_types28 = __toESM(require("prop-types"));
var import_react35 = __toESM(require("react"));
var import_components32 = require("@tarojs/components");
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
  const rootCls = (0, import_classnames31.default)(
    "at-segmented-control",
    {
      "at-segmented-control--disabled": disabled
    },
    className
  );
  return /* @__PURE__ */ import_react35.default.createElement(import_components32.View, { className: rootCls, style: mergeStyle(rootStyle, customStyle) }, values.map((value, i) => /* @__PURE__ */ import_react35.default.createElement(
    import_components32.View,
    {
      className: (0, import_classnames31.default)("at-segmented-control__item", {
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
  customStyle: import_prop_types28.default.oneOfType([import_prop_types28.default.object, import_prop_types28.default.string]),
  className: import_prop_types28.default.oneOfType([import_prop_types28.default.array, import_prop_types28.default.string]),
  current: import_prop_types28.default.number,
  color: import_prop_types28.default.string,
  fontSize: import_prop_types28.default.oneOfType([import_prop_types28.default.string, import_prop_types28.default.number]),
  disabled: import_prop_types28.default.bool,
  values: import_prop_types28.default.array,
  onClick: import_prop_types28.default.func
};
var segmented_control_default = AtSegmentedControl;

// src/components/switch/index.tsx
var import_classnames32 = __toESM(require("classnames"));
var import_prop_types29 = __toESM(require("prop-types"));
var import_react36 = __toESM(require("react"));
var import_components33 = require("@tarojs/components");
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
  const rootCls = (0, import_classnames32.default)(
    "at-switch",
    {
      "at-switch--without-border": !border
    },
    className
  );
  const containerCls = (0, import_classnames32.default)("at-switch__container", {
    "at-switch--disabled": disabled
  });
  return /* @__PURE__ */ import_react36.default.createElement(import_components33.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react36.default.createElement(import_components33.View, { className: "at-switch__title" }, title), /* @__PURE__ */ import_react36.default.createElement(import_components33.View, { className: containerCls }, /* @__PURE__ */ import_react36.default.createElement(import_components33.View, { className: "at-switch__mask" }), /* @__PURE__ */ import_react36.default.createElement(
    import_components33.Switch,
    {
      className: "at-switch__switch",
      checked,
      color,
      onChange: handleChange
    }
  )));
}
AtSwitch.propTypes = {
  customStyle: import_prop_types29.default.oneOfType([import_prop_types29.default.object, import_prop_types29.default.string]),
  className: import_prop_types29.default.oneOfType([import_prop_types29.default.array, import_prop_types29.default.string]),
  title: import_prop_types29.default.string,
  color: import_prop_types29.default.string,
  checked: import_prop_types29.default.bool,
  border: import_prop_types29.default.bool,
  disabled: import_prop_types29.default.bool,
  onChange: import_prop_types29.default.func
};
var switch_default = AtSwitch;

// src/components/tab-bar/index.tsx
var import_classnames33 = __toESM(require("classnames"));
var import_prop_types30 = __toESM(require("prop-types"));
var import_react37 = __toESM(require("react"));
var import_components34 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react37.default.createElement(
    import_components34.View,
    {
      className: (0, import_classnames33.default)(
        {
          "at-tab-bar": true,
          "at-tab-bar--fixed": fixed
        },
        className
      ),
      style: mergeStyle(rootStyle, customStyle)
    },
    tabList.map((item, i) => /* @__PURE__ */ import_react37.default.createElement(
      import_components34.View,
      {
        className: (0, import_classnames33.default)("at-tab-bar__item", {
          "at-tab-bar__item--active": current === i
        }),
        style: current === i ? selectedStyle : defaultStyle,
        key: i,
        onClick: (event) => handleClick(i, event)
      },
      item.iconType ? /* @__PURE__ */ import_react37.default.createElement(
        AtBadge,
        {
          dot: !!item.dot,
          value: item.text,
          maxValue: Number(item.max)
        },
        /* @__PURE__ */ import_react37.default.createElement(import_components34.View, { className: "at-tab-bar__icon" }, /* @__PURE__ */ import_react37.default.createElement(
          import_components34.Text,
          {
            className: (0, import_classnames33.default)(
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
      item.image ? /* @__PURE__ */ import_react37.default.createElement(
        AtBadge,
        {
          dot: !!item.dot,
          value: item.text,
          maxValue: Number(item.max)
        },
        /* @__PURE__ */ import_react37.default.createElement(import_components34.View, { className: "at-tab-bar__icon" }, /* @__PURE__ */ import_react37.default.createElement(
          import_components34.Image,
          {
            className: (0, import_classnames33.default)("at-tab-bar__inner-img", {
              "at-tab-bar__inner-img--inactive": current !== i
            }),
            mode: "widthFix",
            src: item.selectedImage || item.image,
            style: imgStyle
          }
        ), /* @__PURE__ */ import_react37.default.createElement(
          import_components34.Image,
          {
            className: (0, import_classnames33.default)("at-tab-bar__inner-img", {
              "at-tab-bar__inner-img--inactive": current === i
            }),
            mode: "widthFix",
            src: item.image,
            style: imgStyle
          }
        ))
      ) : null,
      /* @__PURE__ */ import_react37.default.createElement(import_components34.View, null, /* @__PURE__ */ import_react37.default.createElement(
        AtBadge,
        {
          dot: item.iconType || item.image ? false : !!item.dot,
          value: item.iconType || item.image ? "" : item.text,
          maxValue: item.iconType || item.image ? 0 : Number(item.max)
        },
        /* @__PURE__ */ import_react37.default.createElement(import_components34.View, { className: "at-tab-bar__title", style: titleStyle }, item.title)
      ))
    ))
  );
}
AtTabBar.propTypes = {
  customStyle: import_prop_types30.default.oneOfType([import_prop_types30.default.object, import_prop_types30.default.string]),
  className: import_prop_types30.default.oneOfType([import_prop_types30.default.array, import_prop_types30.default.string]),
  fixed: import_prop_types30.default.bool,
  backgroundColor: import_prop_types30.default.string,
  current: import_prop_types30.default.number,
  iconSize: import_prop_types30.default.oneOfType([import_prop_types30.default.number, import_prop_types30.default.string]),
  fontSize: import_prop_types30.default.oneOfType([import_prop_types30.default.number, import_prop_types30.default.string]),
  color: import_prop_types30.default.string,
  selectedColor: import_prop_types30.default.string,
  tabList: import_prop_types30.default.array,
  onClick: import_prop_types30.default.func
};
var tab_bar_default = AtTabBar;

// src/components/tabs/index.tsx
var import_classnames34 = __toESM(require("classnames"));
var import_prop_types31 = __toESM(require("prop-types"));
var import_react38 = __toESM(require("react"));
var import_components35 = require("@tarojs/components");
var import_taro6 = __toESM(require("@tarojs/taro"));
var ENV2 = import_taro6.default.getEnv();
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
  const tabIdRef = (0, import_react38.useRef)(isTest() ? "tabs-AOTU2018" : uuid());
  const touchDotRef = (0, import_react38.useRef)(0);
  const timerRef = (0, import_react38.useRef)(null);
  const intervalRef = (0, import_react38.useRef)(0);
  const isMovingRef = (0, import_react38.useRef)(false);
  const tabHeaderRef = (0, import_react38.useRef)(null);
  const [scrollState, setScrollState] = (0, import_react38.useState)({
    _scrollLeft: 0,
    _scrollTop: 0,
    _scrollIntoView: ""
  });
  const getTabHeaderRef = () => {
    if (ENV2 === import_taro6.default.ENV_TYPE.WEB) {
      tabHeaderRef.current = document.getElementById(tabIdRef.current);
    }
  };
  const updateState = (idx) => {
    var _a;
    if (scroll) {
      switch (ENV2) {
        case import_taro6.default.ENV_TYPE.WEAPP:
        case import_taro6.default.ENV_TYPE.ALIPAY:
        case import_taro6.default.ENV_TYPE.SWAN: {
          const index = Math.max(idx - 1, 0);
          setScrollState((prev) => __spreadProps(__spreadValues({}, prev), {
            _scrollIntoView: `tab${tabIdRef.current}${index}`
          }));
          break;
        }
        case import_taro6.default.ENV_TYPE.WEB: {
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
  (0, import_react38.useEffect)(() => {
    getTabHeaderRef();
    updateState(current);
    return () => {
      tabHeaderRef.current = null;
    };
  }, []);
  const prevScrollRef = (0, import_react38.useRef)(scroll);
  const prevCurrentRef = (0, import_react38.useRef)(current);
  const isMountRef = (0, import_react38.useRef)(true);
  (0, import_react38.useEffect)(() => {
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
    const itemCls = (0, import_classnames34.default)({
      "at-tabs__item": true,
      "at-tabs__item--active": current === idx
    });
    return /* @__PURE__ */ import_react38.default.createElement(
      import_components35.View,
      {
        className: itemCls,
        id: `tab${tabIdRef.current}${idx}`,
        key: `at-tabs-item-${idx}`,
        onClick: (event) => handleClick(idx, event)
      },
      item.title,
      /* @__PURE__ */ import_react38.default.createElement(import_components35.View, { className: "at-tabs__item-underline" })
    );
  });
  const rootCls = (0, import_classnames34.default)(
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
  return /* @__PURE__ */ import_react38.default.createElement(import_components35.View, { className: rootCls, style: mergeStyle(heightStyle, customStyle) }, scroll ? /* @__PURE__ */ import_react38.default.createElement(
    import_components35.ScrollView,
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
  ) : /* @__PURE__ */ import_react38.default.createElement(import_components35.View, { id: tabIdRef.current, className: "at-tabs__header" }, tabItems), /* @__PURE__ */ import_react38.default.createElement(
    import_components35.View,
    {
      className: "at-tabs__body",
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onTouchMove: handleTouchMove,
      style: mergeStyle(bodyStyle, heightStyle)
    },
    /* @__PURE__ */ import_react38.default.createElement(import_components35.View, { className: "at-tabs__underline", style: underlineStyle }),
    children
  ));
}
AtTabs.propTypes = {
  customStyle: import_prop_types31.default.oneOfType([import_prop_types31.default.object, import_prop_types31.default.string]),
  className: import_prop_types31.default.oneOfType([import_prop_types31.default.array, import_prop_types31.default.string]),
  height: import_prop_types31.default.string,
  tabDirection: import_prop_types31.default.oneOf(["horizontal", "vertical"]),
  current: import_prop_types31.default.number,
  swipeable: import_prop_types31.default.bool,
  scroll: import_prop_types31.default.bool,
  animated: import_prop_types31.default.bool,
  tabList: import_prop_types31.default.array,
  onClick: import_prop_types31.default.func
};
var tabs_default = AtTabs;

// src/components/tabs-pane/index.tsx
var import_classnames35 = __toESM(require("classnames"));
var import_prop_types32 = __toESM(require("prop-types"));
var import_react39 = __toESM(require("react"));
var import_components36 = require("@tarojs/components");
function AtTabsPane({
  customStyle = "",
  className = "",
  tabDirection = "horizontal",
  index = 0,
  current = 0,
  children
}) {
  return /* @__PURE__ */ import_react39.default.createElement(
    import_components36.View,
    {
      className: (0, import_classnames35.default)(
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
  customStyle: import_prop_types32.default.oneOfType([import_prop_types32.default.object, import_prop_types32.default.string]),
  className: import_prop_types32.default.oneOfType([import_prop_types32.default.array, import_prop_types32.default.string]),
  tabDirection: import_prop_types32.default.oneOf(["horizontal", "vertical"]),
  index: import_prop_types32.default.number,
  current: import_prop_types32.default.number
};
var tabs_pane_default = AtTabsPane;

// src/components/tag/index.tsx
var import_classnames36 = __toESM(require("classnames"));
var import_prop_types33 = __toESM(require("prop-types"));
var import_react40 = __toESM(require("react"));
var import_components37 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react40.default.createElement(
    import_components37.View,
    {
      className: (0, import_classnames36.default)(rootClassName, classObject, className),
      style: customStyle,
      onClick: handleClick
    },
    children
  );
}
AtTag.propTypes = {
  size: import_prop_types33.default.oneOf(["normal", "small"]),
  type: import_prop_types33.default.oneOf(["", "primary"]),
  name: import_prop_types33.default.string,
  circle: import_prop_types33.default.bool,
  active: import_prop_types33.default.bool,
  disabled: import_prop_types33.default.bool,
  customStyle: import_prop_types33.default.oneOfType([import_prop_types33.default.object, import_prop_types33.default.string]),
  onClick: import_prop_types33.default.func
};

// src/components/textarea/index.tsx
var import_classnames37 = __toESM(require("classnames"));
var import_prop_types34 = __toESM(require("prop-types"));
var import_react41 = __toESM(require("react"));
var import_components38 = require("@tarojs/components");
var import_taro7 = __toESM(require("@tarojs/taro"));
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
  const ENV4 = import_taro7.default.getEnv();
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
  const rootCls = (0, import_classnames37.default)(
    "at-textarea",
    `at-textarea--${ENV4}`,
    {
      "at-textarea--error": _maxLength < (value || "").length
    },
    className
  );
  const placeholderCls = (0, import_classnames37.default)("placeholder", placeholderClass);
  return /* @__PURE__ */ import_react41.default.createElement(import_components38.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react41.default.createElement(
    import_components38.Textarea,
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
  ), count && /* @__PURE__ */ import_react41.default.createElement(import_components38.View, { className: "at-textarea__counter" }, (value || "").length, "/", _maxLength));
}
AtTextarea.propTypes = {
  customStyle: import_prop_types34.default.oneOfType([import_prop_types34.default.object, import_prop_types34.default.string]),
  className: import_prop_types34.default.oneOfType([import_prop_types34.default.array, import_prop_types34.default.string]),
  value: import_prop_types34.default.string,
  cursorSpacing: import_prop_types34.default.number,
  maxLength: import_prop_types34.default.oneOfType([import_prop_types34.default.string, import_prop_types34.default.number]),
  placeholderClass: import_prop_types34.default.string,
  placeholderStyle: import_prop_types34.default.string,
  placeholder: import_prop_types34.default.string,
  disabled: import_prop_types34.default.bool,
  autoFocus: import_prop_types34.default.bool,
  focus: import_prop_types34.default.bool,
  showConfirmBar: import_prop_types34.default.bool,
  selectionStart: import_prop_types34.default.number,
  selectionEnd: import_prop_types34.default.number,
  count: import_prop_types34.default.bool,
  textOverflowForbidden: import_prop_types34.default.bool,
  fixed: import_prop_types34.default.bool,
  height: import_prop_types34.default.oneOfType([import_prop_types34.default.string, import_prop_types34.default.number]),
  onLinechange: import_prop_types34.default.func,
  onChange: import_prop_types34.default.func.isRequired,
  onFocus: import_prop_types34.default.func,
  onBlur: import_prop_types34.default.func,
  onConfirm: import_prop_types34.default.func
};
var textarea_default = AtTextarea;

// src/components/timeline/index.tsx
var import_classnames38 = __toESM(require("classnames"));
var import_prop_types35 = __toESM(require("prop-types"));
var import_react42 = __toESM(require("react"));
var import_components39 = require("@tarojs/components");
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
    const iconClass = (0, import_classnames38.default)({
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
    return /* @__PURE__ */ import_react42.default.createElement(
      import_components39.View,
      {
        className: (0, import_classnames38.default)(itemRootClassName),
        key: `at-timeline-item-${index}`,
        onClick: (e) => handleItemClick(index, e)
      },
      /* @__PURE__ */ import_react42.default.createElement(import_components39.View, { className: "at-timeline-item__tail" }),
      /* @__PURE__ */ import_react42.default.createElement(import_components39.View, { className: (0, import_classnames38.default)(dotClass) }, icon && /* @__PURE__ */ import_react42.default.createElement(import_components39.Text, { className: iconClass })),
      /* @__PURE__ */ import_react42.default.createElement(import_components39.View, { className: "at-timeline-item__content" }, /* @__PURE__ */ import_react42.default.createElement(import_components39.View, { className: "at-timeline-item__content-item" }, title), content.map((sub, subIndex) => /* @__PURE__ */ import_react42.default.createElement(
        import_components39.View,
        {
          className: "at-timeline-item__content-item at-timeline-item__content--sub",
          key: subIndex
        },
        sub
      )))
    );
  });
  return /* @__PURE__ */ import_react42.default.createElement(
    import_components39.View,
    {
      className: (0, import_classnames38.default)(rootClassName, rootClassObject, className),
      style: customStyle
    },
    itemElems
  );
}
AtTimeline.propTypes = {
  pending: import_prop_types35.default.bool,
  items: import_prop_types35.default.arrayOf(import_prop_types35.default.object),
  customStyle: import_prop_types35.default.oneOfType([import_prop_types35.default.object, import_prop_types35.default.string])
};

// src/components/toast/index.tsx
var import_classnames39 = __toESM(require("classnames"));
var import_prop_types36 = __toESM(require("prop-types"));
var import_react43 = __toESM(require("react"));
var import_components40 = require("@tarojs/components");

// src/components/toast/img.json
var img_default = {
  error: "data:image/png;base64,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",
  success: "data:image/png;base64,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",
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
  const [_isOpened, setIsOpened] = (0, import_react43.useState)(isOpened);
  const timerRef = (0, import_react43.useRef)(null);
  const isOpenedRef = (0, import_react43.useRef)(_isOpened);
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
  (0, import_react43.useEffect)(() => {
    if (isOpened) {
      makeTimer(duration || 0);
      timerRef.current = null;
    }
  }, []);
  const isMountRef = (0, import_react43.useRef)(true);
  (0, import_react43.useEffect)(() => {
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
  const bodyClass = (0, import_classnames39.default)("toast-body", {
    "at-toast__body--custom-image": image,
    "toast-body--text": !realImg && !icon,
    [`at-toast__body--${status}`]: !!status
  });
  const iconClass = (0, import_classnames39.default)("at-icon", {
    [`at-icon-${icon}`]: icon
  });
  return _isOpened ? /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: (0, import_classnames39.default)("at-toast", className) }, hasMask && /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: "at-toast__overlay" }), /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: bodyClass, style: customStyle, onClick: handleClick }, /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: "toast-body-content" }, realImg ? /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: "toast-body-content__img" }, /* @__PURE__ */ import_react43.default.createElement(
    import_components40.Image,
    {
      className: "toast-body-content__img-item",
      src: realImg,
      mode: "scaleToFill"
    }
  )) : null, isRenderIcon && /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: "toast-body-content__icon" }, /* @__PURE__ */ import_react43.default.createElement(import_components40.Text, { className: iconClass })), text && /* @__PURE__ */ import_react43.default.createElement(import_components40.View, { className: "toast-body-content__info" }, /* @__PURE__ */ import_react43.default.createElement(import_components40.Text, null, text))))) : null;
}
AtToast.propTypes = {
  text: import_prop_types36.default.string,
  icon: import_prop_types36.default.string,
  hasMask: import_prop_types36.default.bool,
  image: import_prop_types36.default.string,
  isOpened: import_prop_types36.default.bool,
  duration: import_prop_types36.default.number,
  status: import_prop_types36.default.oneOf(["", "error", "loading", "success"]),
  onClick: import_prop_types36.default.func,
  onClose: import_prop_types36.default.func
};
var toast_default = AtToast;

// src/components/accordion/index.tsx
var import_classnames40 = __toESM(require("classnames"));
var import_prop_types37 = __toESM(require("prop-types"));
var import_react44 = __toESM(require("react"));
var import_components41 = require("@tarojs/components");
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
  const isCompletedRef = (0, import_react44.useRef)(true);
  const [componentId] = (0, import_react44.useState)(() => uuid());
  const [wrapperHeight, setWrapperHeight] = (0, import_react44.useState)(null);
  const [startOpen, setStartOpen] = (0, import_react44.useState)(false);
  const [, setRenderEpoch] = (0, import_react44.useState)(0);
  const prevOpenRef = (0, import_react44.useRef)(open);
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
  (0, import_react44.useLayoutEffect)(() => {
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
  const rootCls = (0, import_classnames40.default)("at-accordion", className);
  const prefixClass = icon && icon.prefixClass || "at-icon";
  const iconCls = (0, import_classnames40.default)({
    [prefixClass]: true,
    [`${prefixClass}-${icon && icon.value}`]: icon && icon.value,
    "at-accordion__icon": true
  });
  const headerCls = (0, import_classnames40.default)("at-accordion__header", {
    "at-accordion__header--noborder": !hasBorder
  });
  const arrowCls = (0, import_classnames40.default)("at-accordion__arrow", {
    "at-accordion__arrow--folded": !!open
  });
  const contentCls = (0, import_classnames40.default)("at-accordion__content", {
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
  return /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { className: headerCls, onClick: handleClick }, icon && icon.value && /* @__PURE__ */ import_react44.default.createElement(import_components41.Text, { className: iconCls, style: iconStyle }), /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { className: "at-accordion__info" }, /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { className: "at-accordion__info__title" }, title), /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { className: "at-accordion__info__note" }, note)), /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { className: arrowCls }, /* @__PURE__ */ import_react44.default.createElement(import_components41.Text, { className: "at-icon at-icon-chevron-down" }))), /* @__PURE__ */ import_react44.default.createElement(import_components41.View, { style: contentStyle, className: contentCls }, /* @__PURE__ */ import_react44.default.createElement(
    import_components41.View,
    {
      id: `at-accordion__body-${componentId}`,
      className: "at-accordion__body"
    },
    children
  )));
}
AtAccordion.propTypes = {
  customStyle: import_prop_types37.default.oneOfType([import_prop_types37.default.object, import_prop_types37.default.string]),
  className: import_prop_types37.default.oneOfType([import_prop_types37.default.array, import_prop_types37.default.string]),
  open: import_prop_types37.default.bool,
  isAnimation: import_prop_types37.default.bool,
  title: import_prop_types37.default.string,
  note: import_prop_types37.default.string,
  icon: import_prop_types37.default.object,
  hasBorder: import_prop_types37.default.bool,
  onClick: import_prop_types37.default.func
};
var accordion_default = AtAccordion;

// src/components/slider/index.tsx
var import_classnames41 = __toESM(require("classnames"));
var import_prop_types38 = __toESM(require("prop-types"));
var import_react45 = __toESM(require("react"));
var import_components42 = require("@tarojs/components");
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
  const [_value, setValue] = (0, import_react45.useState)(() => clampNumber(value, min, max));
  (0, import_react45.useEffect)(() => {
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
  return /* @__PURE__ */ import_react45.default.createElement(
    import_components42.View,
    {
      className: (0, import_classnames41.default)(
        {
          "at-slider": true,
          "at-slider--disabled": disabled
        },
        className
      ),
      style: customStyle
    },
    /* @__PURE__ */ import_react45.default.createElement(import_components42.View, { className: "at-slider__inner" }, /* @__PURE__ */ import_react45.default.createElement(
      import_components42.Slider,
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
    showValue && /* @__PURE__ */ import_react45.default.createElement(import_components42.View, { className: "at-slider__text" }, `${_value}`)
  );
}
AtSlider.propTypes = {
  customStyle: import_prop_types38.default.oneOfType([import_prop_types38.default.object, import_prop_types38.default.string]),
  className: import_prop_types38.default.oneOfType([import_prop_types38.default.array, import_prop_types38.default.string]),
  min: import_prop_types38.default.number,
  max: import_prop_types38.default.number,
  step: import_prop_types38.default.number,
  value: import_prop_types38.default.number,
  disabled: import_prop_types38.default.bool,
  activeColor: import_prop_types38.default.string,
  backgroundColor: import_prop_types38.default.string,
  blockSize: import_prop_types38.default.number,
  blockColor: import_prop_types38.default.string,
  showValue: import_prop_types38.default.bool,
  onChange: import_prop_types38.default.func,
  onChanging: import_prop_types38.default.func
};
var slider_default = AtSlider;

// src/components/swipe-action/index.tsx
var import_classnames43 = __toESM(require("classnames"));
var import_prop_types39 = __toESM(require("prop-types"));
var import_react47 = __toESM(require("react"));
var import_taro8 = __toESM(require("@tarojs/taro"));
var import_components44 = require("@tarojs/components");

// src/components/swipe-action/options/index.tsx
var import_classnames42 = __toESM(require("classnames"));
var import_react46 = __toESM(require("react"));
var import_components43 = require("@tarojs/components");
function AtSwipeActionOptions({
  className,
  componentId,
  customStyle,
  children
}) {
  const rootClass = (0, import_classnames42.default)("at-swipe-action__options", className);
  return /* @__PURE__ */ import_react46.default.createElement(
    import_components43.View,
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
var AtSwipeAction = (0, import_react47.forwardRef)(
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
    const [componentId] = (0, import_react47.useState)(() => uuid());
    const [offsetSize, setOffsetSize] = (0, import_react47.useState)(0);
    const [_isOpened, setIsOpened] = (0, import_react47.useState)(!!isOpened);
    const [eleWidth, setEleWidth] = (0, import_react47.useState)(0);
    const [maxOffsetSize, setMaxOffsetSize] = (0, import_react47.useState)(0);
    const moveXRef = (0, import_react47.useRef)(offsetSize);
    const getMaxOffsetSize = (0, import_react47.useCallback)(async () => {
      const actionOptionsRect = await delayGetClientRect({
        selectorStr: `#swipeActionOptions-${componentId}`
      });
      setMaxOffsetSize(actionOptionsRect[0].width);
    }, [componentId]);
    const getAreaWidth = (0, import_react47.useCallback)(async () => {
      const systemInfo = await import_taro8.default.getSystemInfo();
      setEleWidth(systemInfo.windowWidth);
    }, []);
    const _reset = (0, import_react47.useCallback)(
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
    (0, import_react47.useEffect)(() => {
      getAreaWidth();
    }, [getAreaWidth]);
    (0, import_react47.useEffect)(() => {
      if (eleWidth > 0) {
        getMaxOffsetSize();
      }
    }, [eleWidth, getMaxOffsetSize]);
    const isOpenedPropRef = (0, import_react47.useRef)(isOpened);
    (0, import_react47.useEffect)(() => {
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
    const stateRef = (0, import_react47.useRef)({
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
    (0, import_react47.useImperativeHandle)(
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
    const rootClass = (0, import_classnames43.default)("at-swipe-action", className);
    return /* @__PURE__ */ import_react47.default.createElement(
      import_components44.View,
      {
        id: `swipeAction-${componentId}`,
        className: rootClass,
        style: {
          width: `${eleWidth}px`
        }
      },
      /* @__PURE__ */ import_react47.default.createElement(
        import_components44.MovableArea,
        {
          className: "at-swipe-action__area",
          style: {
            width: `${eleWidth}px`
          }
        },
        /* @__PURE__ */ import_react47.default.createElement(
          import_components44.MovableView,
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
          Array.isArray(options) && options.length > 0 ? /* @__PURE__ */ import_react47.default.createElement(
            options_default,
            {
              options,
              componentId,
              customStyle: {
                opacity: maxOffsetSize ? 1 : 0
              }
            },
            options.map((item, key) => /* @__PURE__ */ import_react47.default.createElement(
              import_components44.View,
              {
                key: `${item.text}-${key}`,
                style: item.style,
                onClick: (e) => handleClick(item, key, e),
                className: (0, import_classnames43.default)(
                  "at-swipe-action__option",
                  item.className
                )
              },
              /* @__PURE__ */ import_react47.default.createElement(import_components44.Text, { className: "option__text" }, item.text)
            ))
          ) : null
        )
      )
    );
  }
);
AtSwipeAction.propTypes = {
  isOpened: import_prop_types39.default.bool,
  disabled: import_prop_types39.default.bool,
  autoClose: import_prop_types39.default.bool,
  options: import_prop_types39.default.arrayOf(
    import_prop_types39.default.shape({
      text: import_prop_types39.default.string,
      style: import_prop_types39.default.oneOfType([import_prop_types39.default.object, import_prop_types39.default.string]),
      className: import_prop_types39.default.oneOfType([
        import_prop_types39.default.object,
        import_prop_types39.default.string,
        import_prop_types39.default.array
      ])
    })
  ),
  onClick: import_prop_types39.default.func,
  onOpened: import_prop_types39.default.func,
  onClosed: import_prop_types39.default.func
};
var swipe_action_default = AtSwipeAction;

// src/components/search-bar/index.tsx
var import_classnames44 = __toESM(require("classnames"));
var import_prop_types40 = __toESM(require("prop-types"));
var import_react48 = __toESM(require("react"));
var import_components45 = require("@tarojs/components");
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
  const [isFocus, setIsFocus] = (0, import_react48.useState)(!!focus);
  (0, import_react48.useEffect)(() => {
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
  const rootCls = (0, import_classnames44.default)(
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
  return /* @__PURE__ */ import_react48.default.createElement(import_components45.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react48.default.createElement(import_components45.View, { className: "at-search-bar__input-cnt" }, /* @__PURE__ */ import_react48.default.createElement(
    import_components45.View,
    {
      className: "at-search-bar__placeholder-wrap",
      style: placeholderWrapStyle
    },
    /* @__PURE__ */ import_react48.default.createElement(import_components45.Text, { className: "at-icon at-icon-search" }),
    /* @__PURE__ */ import_react48.default.createElement(import_components45.Text, { className: "at-search-bar__placeholder", style: placeholderStyle }, isFocus ? "" : resolvedPlaceholder)
  ), /* @__PURE__ */ import_react48.default.createElement(
    import_components45.Input,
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
  ), /* @__PURE__ */ import_react48.default.createElement(
    import_components45.View,
    {
      className: "at-search-bar__clear",
      style: clearIconStyle,
      onTouchStart: handleClear
    },
    /* @__PURE__ */ import_react48.default.createElement(import_components45.Text, { className: "at-icon at-icon-close-circle" })
  )), /* @__PURE__ */ import_react48.default.createElement(
    import_components45.View,
    {
      className: "at-search-bar__action",
      style: actionStyle,
      onClick: handleActionClick
    },
    resolvedActionName
  ));
}
AtSearchBar.propTypes = {
  value: import_prop_types40.default.string,
  placeholder: import_prop_types40.default.string,
  maxLength: import_prop_types40.default.number,
  fixed: import_prop_types40.default.bool,
  focus: import_prop_types40.default.bool,
  disabled: import_prop_types40.default.bool,
  showActionButton: import_prop_types40.default.bool,
  actionName: import_prop_types40.default.string,
  inputType: import_prop_types40.default.oneOf(["text", "number", "idcard", "digit"]),
  onChange: import_prop_types40.default.func,
  onFocus: import_prop_types40.default.func,
  onBlur: import_prop_types40.default.func,
  onConfirm: import_prop_types40.default.func,
  onActionClick: import_prop_types40.default.func,
  onClear: import_prop_types40.default.func,
  enableNative: import_prop_types40.default.bool
};
var search_bar_default = AtSearchBar;

// src/components/load-more/index.tsx
var import_classnames45 = __toESM(require("classnames"));
var import_prop_types41 = __toESM(require("prop-types"));
var import_react49 = __toESM(require("react"));
var import_components46 = require("@tarojs/components");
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
    component = /* @__PURE__ */ import_react49.default.createElement(activity_indicator_default, { mode: "center", content: resolvedLoadingText });
  } else if (status === "more") {
    component = /* @__PURE__ */ import_react49.default.createElement(import_components46.View, { className: "at-load-more__cnt" }, /* @__PURE__ */ import_react49.default.createElement(button_default, { full: true, onClick: handleClick, customStyle: moreBtnStyle }, resolvedMoreText));
  } else {
    component = /* @__PURE__ */ import_react49.default.createElement(import_components46.Text, { className: "at-load-more__tip", style: noMoreTextStyle }, resolvedNoMoreText);
  }
  return /* @__PURE__ */ import_react49.default.createElement(import_components46.View, { className: (0, import_classnames45.default)("at-load-more", className), style: customStyle }, component);
}
AtLoadMore.propTypes = {
  customStyle: import_prop_types41.default.oneOfType([import_prop_types41.default.object, import_prop_types41.default.string]),
  className: import_prop_types41.default.oneOfType([import_prop_types41.default.array, import_prop_types41.default.string]),
  noMoreTextStyle: import_prop_types41.default.oneOfType([import_prop_types41.default.object, import_prop_types41.default.string]),
  moreBtnStyle: import_prop_types41.default.oneOfType([import_prop_types41.default.object, import_prop_types41.default.string]),
  status: import_prop_types41.default.oneOf(["more", "loading", "noMore"]),
  loadingText: import_prop_types41.default.string,
  moreText: import_prop_types41.default.string,
  noMoreText: import_prop_types41.default.string,
  onClick: import_prop_types41.default.func
};
var load_more_default = AtLoadMore;

// src/components/divider/index.tsx
var import_classnames46 = __toESM(require("classnames"));
var import_prop_types42 = __toESM(require("prop-types"));
var import_react50 = __toESM(require("react"));
var import_components47 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react50.default.createElement(
    import_components47.View,
    {
      className: (0, import_classnames46.default)("at-divider", className),
      style: mergeStyle(rootStyle, customStyle)
    },
    /* @__PURE__ */ import_react50.default.createElement(import_components47.View, { className: "at-divider__content", style: fontStyle }, content === "" ? children : content),
    /* @__PURE__ */ import_react50.default.createElement(import_components47.View, { className: "at-divider__line", style: lineStyle })
  );
}
AtDivider.propTypes = {
  customStyle: import_prop_types42.default.oneOfType([import_prop_types42.default.object, import_prop_types42.default.string]),
  className: import_prop_types42.default.oneOfType([import_prop_types42.default.array, import_prop_types42.default.string]),
  content: import_prop_types42.default.string,
  height: import_prop_types42.default.oneOfType([import_prop_types42.default.number, import_prop_types42.default.string]),
  fontColor: import_prop_types42.default.string,
  fontSize: import_prop_types42.default.oneOfType([import_prop_types42.default.number, import_prop_types42.default.string]),
  lineColor: import_prop_types42.default.string
};

// src/components/countdown/index.tsx
var import_classnames47 = __toESM(require("classnames"));
var import_prop_types44 = __toESM(require("prop-types"));
var import_react52 = __toESM(require("react"));
var import_components49 = require("@tarojs/components");
var import_taro9 = require("@tarojs/taro");

// src/components/countdown/item/index.tsx
var import_prop_types43 = __toESM(require("prop-types"));
var import_react51 = __toESM(require("react"));
var import_components48 = require("@tarojs/components");
function formatNum(num) {
  return num <= 9 ? `0${num}` : `${num}`;
}
function AtCountdownItem({
  num = 0,
  separator = ":"
}) {
  return /* @__PURE__ */ import_react51.default.createElement(import_components48.View, { className: "at-countdown__item" }, /* @__PURE__ */ import_react51.default.createElement(import_components48.View, { className: "at-countdown__time-box" }, /* @__PURE__ */ import_react51.default.createElement(import_components48.Text, { className: "at-countdown__time" }, formatNum(num))), /* @__PURE__ */ import_react51.default.createElement(import_components48.Text, { className: "at-countdown__separator" }, separator));
}
AtCountdownItem.propTypes = {
  num: import_prop_types43.default.number.isRequired,
  separator: import_prop_types43.default.string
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
  const mergedFormat = (0, import_react52.useMemo)(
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
  const propsRef = (0, import_react52.useRef)({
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
  const isMountedRef = (0, import_react52.useRef)(false);
  const secondsRef = (0, import_react52.useRef)(toSeconds(day, hours, minutes, seconds));
  const timerRef = (0, import_react52.useRef)();
  const calculateTime = (0, import_react52.useCallback)(() => {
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
  const [_day, setDay] = (0, import_react52.useState)(initialTime.day);
  const [_hours, setHours] = (0, import_react52.useState)(initialTime.hours);
  const [_minutes, setMinutes] = (0, import_react52.useState)(initialTime.minutes);
  const [_seconds, setSeconds] = (0, import_react52.useState)(initialTime.seconds);
  const clearTimer = (0, import_react52.useCallback)(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = 0;
    }
  }, []);
  const countdown = (0, import_react52.useCallback)(() => {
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
  const setTimer = (0, import_react52.useCallback)(() => {
    if (!timerRef.current) countdown();
  }, [countdown]);
  (0, import_react52.useEffect)(() => {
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
  (0, import_react52.useEffect)(() => {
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
  (0, import_react52.useEffect)(() => {
    setTimer();
    return () => {
      clearTimer();
    };
  }, [setTimer, clearTimer]);
  (0, import_taro9.useDidHide)(() => {
    clearTimer();
  });
  (0, import_taro9.useDidShow)(() => {
    setTimer();
  });
  return /* @__PURE__ */ import_react52.default.createElement(
    import_components49.View,
    {
      className: (0, import_classnames47.default)(
        {
          "at-countdown": true,
          "at-countdown--card": isCard
        },
        className
      ),
      style: customStyle
    },
    isShowDay && /* @__PURE__ */ import_react52.default.createElement(item_default3, { num: _day, separator: mergedFormat.day }),
    isShowHour && /* @__PURE__ */ import_react52.default.createElement(item_default3, { num: _hours, separator: mergedFormat.hours }),
    isShowMinute && /* @__PURE__ */ import_react52.default.createElement(item_default3, { num: _minutes, separator: mergedFormat.minutes }),
    /* @__PURE__ */ import_react52.default.createElement(item_default3, { num: _seconds, separator: mergedFormat.seconds })
  );
}
AtCountdown.propTypes = {
  customStyle: import_prop_types44.default.oneOfType([import_prop_types44.default.object, import_prop_types44.default.string]),
  className: import_prop_types44.default.oneOfType([import_prop_types44.default.array, import_prop_types44.default.string]),
  isCard: import_prop_types44.default.bool,
  isShowDay: import_prop_types44.default.bool,
  isShowHour: import_prop_types44.default.bool,
  isShowMinute: import_prop_types44.default.bool,
  format: import_prop_types44.default.object,
  day: import_prop_types44.default.number,
  hours: import_prop_types44.default.number,
  minutes: import_prop_types44.default.number,
  seconds: import_prop_types44.default.number,
  onTimeUp: import_prop_types44.default.func
};
var countdown_default = AtCountdown;

// src/components/steps/index.tsx
var import_classnames48 = __toESM(require("classnames"));
var import_prop_types45 = __toESM(require("prop-types"));
var import_react53 = __toESM(require("react"));
var import_components50 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: (0, import_classnames48.default)("at-steps", className), style: customStyle }, !!items && items.map((item, i) => /* @__PURE__ */ import_react53.default.createElement(
    import_components50.View,
    {
      key: item.title,
      className: (0, import_classnames48.default)({
        "at-steps__item": true,
        "at-steps__item--active": i === current,
        "at-steps__item--inactive": i !== current
      }),
      onClick: (event) => handleClick(i, event)
    },
    /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: "at-steps__circular-wrap" }, i !== 0 && /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: "at-steps__left-line" }), item.status ? /* @__PURE__ */ import_react53.default.createElement(
      import_components50.View,
      {
        className: (0, import_classnames48.default)({
          "at-icon": true,
          "at-icon-check-circle": item.status === "success",
          "at-icon-close-circle": item.status === "error",
          "at-steps__single-icon": true,
          "at-steps__single-icon--success": item.status === "success",
          "at-steps__single-icon--error": item.status === "error"
        })
      }
    ) : /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: "at-steps__circular" }, item.icon ? /* @__PURE__ */ import_react53.default.createElement(
      import_components50.Text,
      {
        className: (0, import_classnames48.default)("at-icon", {
          [`at-icon-${item.icon.value}`]: item.icon.value,
          "at-steps__circle-icon": true
        })
      }
    ) : /* @__PURE__ */ import_react53.default.createElement(import_components50.Text, { className: "at-steps__num" }, i + 1)), i !== items.length - 1 && /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: "at-steps__right-line" })),
    /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: "at-steps__title" }, item.title),
    /* @__PURE__ */ import_react53.default.createElement(import_components50.View, { className: "at-steps__desc" }, item.desc)
  )));
}
AtSteps.propTypes = {
  customStyle: import_prop_types45.default.oneOfType([import_prop_types45.default.object, import_prop_types45.default.string]),
  className: import_prop_types45.default.oneOfType([import_prop_types45.default.array, import_prop_types45.default.string]),
  current: import_prop_types45.default.number,
  items: import_prop_types45.default.array,
  onChange: import_prop_types45.default.func
};

// src/components/curtain/index.tsx
var import_classnames49 = __toESM(require("classnames"));
var import_prop_types46 = __toESM(require("prop-types"));
var import_react54 = __toESM(require("react"));
var import_components51 = require("@tarojs/components");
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
  const curtainClass = (0, import_classnames49.default)(
    {
      "at-curtain": true,
      "at-curtain--closed": !isOpened
    },
    className
  );
  const btnCloseClass = (0, import_classnames49.default)({
    "at-curtain__btn-close": true,
    [`at-curtain__btn-close--${closeBtnPosition}`]: closeBtnPosition
  });
  return /* @__PURE__ */ import_react54.default.createElement(
    import_components51.View,
    {
      className: curtainClass,
      style: customStyle,
      onClick: stopPropagation
    },
    /* @__PURE__ */ import_react54.default.createElement(import_components51.View, { className: "at-curtain__container" }, /* @__PURE__ */ import_react54.default.createElement(import_components51.View, { className: "at-curtain__body" }, children, /* @__PURE__ */ import_react54.default.createElement(import_components51.View, { className: btnCloseClass, onClick: handleClose })))
  );
}
AtCurtain.propTypes = {
  customStyle: import_prop_types46.default.oneOfType([import_prop_types46.default.object, import_prop_types46.default.string]),
  className: import_prop_types46.default.oneOfType([import_prop_types46.default.array, import_prop_types46.default.string]),
  isOpened: import_prop_types46.default.bool,
  closeBtnPosition: import_prop_types46.default.string,
  onClose: import_prop_types46.default.func
};
var curtain_default = AtCurtain;

// src/components/message/index.tsx
var import_classnames50 = __toESM(require("classnames"));
var import_prop_types47 = __toESM(require("prop-types"));
var import_react55 = __toESM(require("react"));
var import_components52 = require("@tarojs/components");
var import_taro10 = __toESM(require("@tarojs/taro"));
function AtMessage({
  customStyle = "",
  className = ""
}) {
  const [_isOpened, setIsOpened] = (0, import_react55.useState)(false);
  const [_message, setMessage] = (0, import_react55.useState)("");
  const [_type, setType] = (0, import_react55.useState)("info");
  const durationRef = (0, import_react55.useRef)(3e3);
  const timerRef = (0, import_react55.useRef)(null);
  const bindMessageListener = (0, import_react55.useCallback)(() => {
    import_taro10.default.eventCenter.on("atMessage", (options = {}) => {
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
    import_taro10.default.atMessage = import_taro10.default.eventCenter.trigger.bind(
      import_taro10.default.eventCenter,
      "atMessage"
    );
  }, []);
  (0, import_react55.useEffect)(() => {
    bindMessageListener();
    return () => {
      import_taro10.default.eventCenter.off("atMessage");
    };
  }, [bindMessageListener]);
  (0, import_taro10.useDidShow)(() => {
    bindMessageListener();
  });
  (0, import_taro10.useDidHide)(() => {
    import_taro10.default.eventCenter.off("atMessage");
  });
  const rootCls = (0, import_classnames50.default)(
    {
      "at-message": true,
      "at-message--show": _isOpened,
      "at-message--hidden": !_isOpened
    },
    `at-message--${_type}`,
    className
  );
  return /* @__PURE__ */ import_react55.default.createElement(import_components52.View, { className: rootCls, style: customStyle }, _message);
}
AtMessage.propTypes = {
  customStyle: import_prop_types47.default.oneOfType([import_prop_types47.default.object, import_prop_types47.default.string]),
  className: import_prop_types47.default.oneOfType([import_prop_types47.default.array, import_prop_types47.default.string])
};
var message_default = AtMessage;

// src/components/image-picker/index.tsx
var import_classnames51 = __toESM(require("classnames"));
var import_prop_types48 = __toESM(require("prop-types"));
var import_react56 = __toESM(require("react"));
var import_components53 = require("@tarojs/components");
var import_taro11 = __toESM(require("@tarojs/taro"));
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
  const ENV4 = import_taro11.default.getEnv();
  const chooseFile = () => {
    const filePathName = ENV4 === import_taro11.default.ENV_TYPE.ALIPAY ? "apFilePaths" : "tempFiles";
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
    import_taro11.default.chooseImage(params).then((res) => {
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
    if (ENV4 === import_taro11.default.ENV_TYPE.WEB) {
      window.URL.revokeObjectURL(files[idx].url);
    }
    const newFiles = files.filter((_, i) => i !== idx);
    onChange(newFiles, "remove", idx);
  };
  const rowLength = length <= 0 ? 1 : length;
  const matrix = generateMatrix(files, rowLength, showAddBtn);
  const rootCls = (0, import_classnames51.default)("at-image-picker", className);
  return /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: rootCls, style: customStyle }, matrix.map((row, i) => /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: "at-image-picker__flex-box", key: i + 1 }, row.map(
    (item, j) => item.url ? /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: "at-image-picker__flex-item", key: i * length + j }, /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: "at-image-picker__item" }, /* @__PURE__ */ import_react56.default.createElement(
      import_components53.View,
      {
        className: "at-image-picker__remove-btn",
        onClick: (event) => handleRemoveImg(i * length + j, event)
      }
    ), /* @__PURE__ */ import_react56.default.createElement(
      import_components53.Image,
      {
        className: "at-image-picker__preview-img",
        mode,
        src: item.url,
        onClick: () => handleImageClick(i * length + j)
      }
    ))) : /* @__PURE__ */ import_react56.default.createElement(
      import_components53.View,
      {
        className: "at-image-picker__flex-item",
        key: `empty_${i * length}${j}`
      },
      item.type === "btn" && /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { onClick: chooseFile }, children || /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: "at-image-picker__item at-image-picker__choose-btn" }, /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: "add-bar" }), /* @__PURE__ */ import_react56.default.createElement(import_components53.View, { className: "add-bar" })))
    )
  ))));
}
AtImagePicker.propTypes = {
  className: import_prop_types48.default.oneOfType([import_prop_types48.default.string, import_prop_types48.default.array]),
  customStyle: import_prop_types48.default.oneOfType([import_prop_types48.default.string, import_prop_types48.default.object]),
  files: import_prop_types48.default.array,
  mode: import_prop_types48.default.oneOf([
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
  showAddBtn: import_prop_types48.default.bool,
  multiple: import_prop_types48.default.bool,
  length: import_prop_types48.default.number,
  onChange: import_prop_types48.default.func,
  onImageClick: import_prop_types48.default.func,
  onFail: import_prop_types48.default.func,
  count: import_prop_types48.default.number,
  sizeType: import_prop_types48.default.array,
  sourceType: import_prop_types48.default.array
};
var image_picker_default = AtImagePicker;

// src/components/range/index.tsx
var import_classnames52 = __toESM(require("classnames"));
var import_prop_types49 = __toESM(require("prop-types"));
var import_react57 = __toESM(require("react"));
var import_components54 = require("@tarojs/components");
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
  const widthRef = (0, import_react57.useRef)(0);
  const leftRef = (0, import_react57.useRef)(0);
  const deltaValueRef = (0, import_react57.useRef)(max - min);
  const currentSliderRef = (0, import_react57.useRef)("");
  const [{ aX, bX }, setAxis] = (0, import_react57.useState)({ aX: 0, bX: 0 });
  const stateRef = (0, import_react57.useRef)({ aX: 0, bX: 0 });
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
  (0, import_react57.useEffect)(() => {
    updatePos();
    setValue(value);
  }, []);
  const prevValueRef = (0, import_react57.useRef)(value);
  (0, import_react57.useEffect)(() => {
    var _a, _b;
    updatePos();
    if (((_a = prevValueRef.current) == null ? void 0 : _a[0]) !== (value == null ? void 0 : value[0]) || ((_b = prevValueRef.current) == null ? void 0 : _b[1]) !== (value == null ? void 0 : value[1])) {
      setValue(value);
    }
    prevValueRef.current = value;
  }, [value, min, max]);
  const rootCls = (0, import_classnames52.default)(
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
  return /* @__PURE__ */ import_react57.default.createElement(import_components54.View, { className: rootCls, style: customStyle, onClick: handleClick }, /* @__PURE__ */ import_react57.default.createElement(import_components54.View, { className: "at-range__container", style: containerStyle }, /* @__PURE__ */ import_react57.default.createElement(import_components54.View, { className: "at-range__rail", style: railStyle }), /* @__PURE__ */ import_react57.default.createElement(
    import_components54.View,
    {
      className: "at-range__track",
      style: mergeStyle(atTrackStyle, trackStyle)
    }
  ), /* @__PURE__ */ import_react57.default.createElement(
    import_components54.View,
    {
      className: "at-range__slider",
      style: mergeStyle(sliderAStyle, sliderStyle),
      onTouchMove: (event) => handleTouchMove("aX", event),
      onTouchEnd: () => handleTouchEnd("aX")
    }
  ), /* @__PURE__ */ import_react57.default.createElement(
    import_components54.View,
    {
      className: "at-range__slider",
      style: mergeStyle(sliderBStyle, sliderStyle),
      onTouchMove: (event) => handleTouchMove("bX", event),
      onTouchEnd: () => handleTouchEnd("bX")
    }
  )));
}
AtRange.propTypes = {
  customStyle: import_prop_types49.default.oneOfType([import_prop_types49.default.object, import_prop_types49.default.string]),
  className: import_prop_types49.default.oneOfType([import_prop_types49.default.array, import_prop_types49.default.string]),
  sliderStyle: import_prop_types49.default.oneOfType([import_prop_types49.default.object, import_prop_types49.default.string]),
  railStyle: import_prop_types49.default.oneOfType([import_prop_types49.default.object, import_prop_types49.default.string]),
  trackStyle: import_prop_types49.default.oneOfType([import_prop_types49.default.object, import_prop_types49.default.string]),
  value: import_prop_types49.default.array,
  min: import_prop_types49.default.number,
  max: import_prop_types49.default.number,
  disabled: import_prop_types49.default.bool,
  blockSize: import_prop_types49.default.number,
  onChange: import_prop_types49.default.func,
  onAfterChange: import_prop_types49.default.func
};
var range_default = AtRange;

// src/components/indexes/index.tsx
var import_classnames53 = __toESM(require("classnames"));
var import_prop_types50 = __toESM(require("prop-types"));
var import_react58 = __toESM(require("react"));
var import_components55 = require("@tarojs/components");
var import_taro12 = __toESM(require("@tarojs/taro"));
var ENV3 = import_taro12.default.getEnv();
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
  const [_scrollIntoView, setScrollIntoView] = (0, import_react58.useState)("");
  const [_scrollTop, setScrollTop] = (0, import_react58.useState)(0);
  const [_tipText, setTipText] = (0, import_react58.useState)("");
  const [_isShowToast, setIsShowToast] = (0, import_react58.useState)(false);
  const isWEB = import_taro12.default.getEnv() === import_taro12.default.ENV_TYPE.WEB;
  const [currentIndex, setCurrentIndex] = (0, import_react58.useState)(-1);
  const menuHeightRef = (0, import_react58.useRef)(0);
  const startTopRef = (0, import_react58.useRef)(0);
  const itemHeightRef = (0, import_react58.useRef)(0);
  const touchCurrentIndexRef = (0, import_react58.useRef)(-1);
  const [listId] = (0, import_react58.useState)(
    () => isTest() ? "indexes-list-AOTU2018" : `list-${uuid()}`
  );
  const timeoutTimerRef = (0, import_react58.useRef)();
  const listRef = (0, import_react58.useRef)(null);
  const indexMapRef = (0, import_react58.useRef)([]);
  const updateState = (0, import_react58.useCallback)(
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
        import_taro12.default.vibrateShort();
      }
    },
    [isShowToast, isVibrate]
  );
  const jumpTarget = (0, import_react58.useCallback)(
    (_scrollIntoViewTarget, idx) => {
      const _tipTextValue = idx === 0 ? topKey : list[idx - 1].key;
      if (ENV3 === import_taro12.default.ENV_TYPE.WEB) {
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
  const jumpTargetByKey = (0, import_react58.useCallback)(
    (key) => {
      const index = list.findIndex((item) => item.key === key);
      const targetView = `at-indexes__list-${key}`;
      jumpTarget(targetView, index + 1);
    },
    [list, jumpTarget]
  );
  const initData = (0, import_react58.useCallback)(async () => {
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
  const getAnchorIndex = (0, import_react58.useCallback)((scrollTop2) => {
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
  (0, import_react58.useEffect)(() => {
    onScrollIntoView && onScrollIntoView(jumpTargetByKey);
  }, [onScrollIntoView, jumpTargetByKey]);
  const listLengthRef = (0, import_react58.useRef)(list.length);
  (0, import_react58.useEffect)(() => {
    if (ENV3 === import_taro12.default.ENV_TYPE.WEB) {
      listRef.current = document.getElementById(listId);
    }
    initData();
  }, [listId, initData]);
  (0, import_react58.useEffect)(() => {
    if (listLengthRef.current === list.length) return;
    listLengthRef.current = list.length;
    initData();
  }, [list.length, initData]);
  const toastStyle = { minWidth: pxTransform(100) };
  const rootCls = (0, import_classnames53.default)("at-indexes", className);
  const menuList = list.map((dataList, i) => {
    const { key } = dataList;
    const targetView = `at-indexes__list-${key}`;
    return /* @__PURE__ */ import_react58.default.createElement(
      import_components55.View,
      {
        className: (0, import_classnames53.default)("at-indexes__menu-item", {
          "at-indexes__menu-item--active": currentIndex === i
        }),
        key,
        onClick: () => jumpTarget(targetView, i + 1)
      },
      key
    );
  });
  const indexesList = list.map((dataList) => /* @__PURE__ */ import_react58.default.createElement(
    import_components55.View,
    {
      id: `at-indexes__list-${dataList.key}`,
      className: "at-indexes__list",
      key: dataList.key
    },
    /* @__PURE__ */ import_react58.default.createElement(import_components55.View, { className: "at-indexes__list-title" }, dataList.title),
    /* @__PURE__ */ import_react58.default.createElement(list_default, null, dataList.items && dataList.items.map((item) => /* @__PURE__ */ import_react58.default.createElement(
      item_default2,
      {
        key: item.name,
        title: item.name,
        onClick: () => handleClick(item)
      }
    )))
  ));
  return /* @__PURE__ */ import_react58.default.createElement(import_components55.View, { className: rootCls, style: customStyle }, /* @__PURE__ */ import_react58.default.createElement(
    toast_default,
    {
      customStyle: toastStyle,
      isOpened: _isShowToast,
      text: _tipText,
      duration: 2e3
    }
  ), /* @__PURE__ */ import_react58.default.createElement(
    import_components55.View,
    {
      className: "at-indexes__menu",
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd
    },
    /* @__PURE__ */ import_react58.default.createElement(
      import_components55.View,
      {
        className: "at-indexes__menu-item",
        onClick: () => jumpTarget("at-indexes__top", 0)
      },
      topKey
    ),
    menuList
  ), /* @__PURE__ */ import_react58.default.createElement(
    import_components55.ScrollView,
    {
      className: "at-indexes__body",
      id: listId,
      scrollY: true,
      scrollWithAnimation: animation,
      scrollTop: isWEB ? _scrollTop : void 0,
      scrollIntoView: !isWEB ? _scrollIntoView : "",
      onScroll: handleScroll
    },
    /* @__PURE__ */ import_react58.default.createElement(import_components55.View, { className: "at-indexes__content", id: "at-indexes__top" }, children),
    indexesList
  ));
}
AtIndexes.propTypes = {
  customStyle: import_prop_types50.default.oneOfType([import_prop_types50.default.object, import_prop_types50.default.string]),
  className: import_prop_types50.default.oneOfType([import_prop_types50.default.array, import_prop_types50.default.string]),
  animation: import_prop_types50.default.bool,
  isVibrate: import_prop_types50.default.bool,
  isShowToast: import_prop_types50.default.bool,
  topKey: import_prop_types50.default.string,
  list: import_prop_types50.default.array,
  onClick: import_prop_types50.default.func,
  onScrollIntoView: import_prop_types50.default.func
};
var indexes_default = AtIndexes;

// src/components/calendar/index.tsx
var import_classnames57 = __toESM(require("classnames"));
var import_dayjs5 = __toESM(require("dayjs"));
var import_react63 = __toESM(require("react"));
var import_components60 = require("@tarojs/components");

// src/components/calendar/body/index.tsx
var import_classnames55 = __toESM(require("classnames"));
var import_dayjs3 = __toESM(require("dayjs"));
var import_react61 = __toESM(require("react"));
var import_components58 = require("@tarojs/components");

// src/components/calendar/common/helper.ts
var import_dayjs2 = __toESM(require("dayjs"));
var import_flow = __toESM(require("lodash/flow"));

// src/components/calendar/common/constant.ts
var TYPE_PRE_MONTH = -1;
var TYPE_NOW_MONTH = 0;
var TYPE_NEXT_MONTH = 1;

// src/components/calendar/common/plugins.ts
var import_dayjs = __toESM(require("dayjs"));
var import_isEmpty = __toESM(require("lodash/isEmpty"));
function handleActive(args, item) {
  const { selectedDate } = args;
  const { _value } = item;
  const { start, end } = selectedDate;
  const dayjsEnd = (0, import_dayjs.default)(end);
  const dayjsStart = start ? (0, import_dayjs.default)(start) : dayjsEnd;
  item.isSelected = (_value == null ? void 0 : _value.isSame(dayjsEnd)) || (_value == null ? void 0 : _value.isSame(dayjsStart)) || (_value == null ? void 0 : _value.isAfter(dayjsStart)) && (_value == null ? void 0 : _value.isBefore(dayjsEnd));
  item.isSelectedHead = _value == null ? void 0 : _value.isSame(dayjsStart);
  item.isSelectedTail = _value == null ? void 0 : _value.isSame(dayjsEnd);
  item.isToday = (_value == null ? void 0 : _value.diff((0, import_dayjs.default)(Date.now()).startOf("day"), "day")) === 0;
  return item;
}
function handleMarks(args, item) {
  const { options } = args;
  const { _value } = item;
  const { marks } = options;
  const markList = marks.filter(
    (mark) => _value ? (0, import_dayjs.default)(mark.value).startOf("day").isSame(_value) : false
  );
  item.marks = markList.slice(0, 1);
  return item;
}
function handleDisabled(args, item) {
  const { options } = args;
  const { _value } = item;
  const { minDate, maxDate, disabledDate } = options;
  const dayjsMinDate = (0, import_dayjs.default)(minDate);
  const dayjsMaxDate = (0, import_dayjs.default)(maxDate);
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
  if (!(0, import_isEmpty.default)(validDates)) {
    const isInclude = validDates.some(
      (date) => _value ? (0, import_dayjs.default)(date.value).startOf("day").isSame(_value) : false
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
  return (0, import_flow.default)(bindedPlugins)(item);
}
function generateCalendarGroup(options) {
  return function(generateDate, selectedDate, isShowStatus) {
    const date = (0, import_dayjs2.default)(generateDate);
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
var import_classnames54 = __toESM(require("classnames"));
var import_react59 = __toESM(require("react"));
var import_components56 = require("@tarojs/components");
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
  return /* @__PURE__ */ import_react59.default.createElement(import_components56.View, { className: "at-calendar__list flex" }, list.map((item) => /* @__PURE__ */ import_react59.default.createElement(
    import_components56.View,
    {
      key: `list-item-${item.value}`,
      onClick: () => handleClick(item),
      onLongPress: () => handleLongClick(item),
      className: (0, import_classnames54.default)("flex__item", `flex__item--${MAP[item.type]}`, {
        "flex__item--today": item.isToday,
        "flex__item--active": item.isActive,
        "flex__item--selected": item.isSelected,
        "flex__item--selected-head": item.isSelectedHead,
        "flex__item--selected-tail": item.isSelectedTail,
        "flex__item--blur": item.isDisabled || item.type === TYPE_PRE_MONTH || item.type === TYPE_NEXT_MONTH
      })
    },
    /* @__PURE__ */ import_react59.default.createElement(import_components56.View, { className: "flex__item-container" }, /* @__PURE__ */ import_react59.default.createElement(import_components56.View, { className: "container-text" }, item.text)),
    /* @__PURE__ */ import_react59.default.createElement(import_components56.View, { className: "flex__item-extra extra" }, item.marks && item.marks.length > 0 ? /* @__PURE__ */ import_react59.default.createElement(import_components56.View, { className: "extra-marks" }, item.marks.map((mark, key) => /* @__PURE__ */ import_react59.default.createElement(import_components56.Text, { key, className: "mark" }, mark.value))) : null)
  )));
}
var date_list_default = AtCalendarList;

// src/components/calendar/ui/day-list/index.tsx
var import_react60 = __toESM(require("react"));
var import_components57 = require("@tarojs/components");
function AtCalendarHeader() {
  const { weekdays } = useComponentLocale("Calendar");
  return /* @__PURE__ */ import_react60.default.createElement(import_components57.View, { className: "at-calendar__header header" }, /* @__PURE__ */ import_react60.default.createElement(import_components57.View, { className: "header__flex" }, weekdays.map((weekday) => /* @__PURE__ */ import_react60.default.createElement(import_components57.View, { key: weekday, className: "header__flex-item" }, weekday))));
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
  const changeCountRef = (0, import_react61.useRef)(0);
  const currentSwiperIndexRef = (0, import_react61.useRef)(1);
  const startXRef = (0, import_react61.useRef)(0);
  const swipeStartPointRef = (0, import_react61.useRef)(0);
  const isPreMonthRef = (0, import_react61.useRef)(false);
  const maxWidthRef = (0, import_react61.useRef)(0);
  const isTouchingRef = (0, import_react61.useRef)(false);
  const generateFuncRef = (0, import_react61.useRef)(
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
    const dayjsDate = (0, import_dayjs3.default)(genDate);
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
  const [listGroup, setListGroup] = (0, import_react61.useState)(
    () => getGroups(generateDate, selectedDate)
  );
  const [offsetSize, setOffsetSize] = (0, import_react61.useState)(0);
  const [isAnimate, setIsAnimate] = (0, import_react61.useState)(false);
  (0, import_react61.useEffect)(() => {
    delayQuerySelector(".at-calendar-slider__main").then((res) => {
      maxWidthRef.current = res[0].width;
    });
  }, []);
  const isMountedRef = (0, import_react61.useRef)(false);
  (0, import_react61.useEffect)(() => {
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
    return /* @__PURE__ */ import_react61.default.createElement(
      import_components58.View,
      {
        className: (0, import_classnames55.default)(
          "main",
          "at-calendar-slider__main",
          `at-calendar-slider__main--${process.env.TARO_ENV}`
        )
      },
      /* @__PURE__ */ import_react61.default.createElement(day_list_default, null),
      /* @__PURE__ */ import_react61.default.createElement(import_components58.View, { className: "main__body body" }, /* @__PURE__ */ import_react61.default.createElement(import_components58.View, { className: "body__slider body__slider--now" }, /* @__PURE__ */ import_react61.default.createElement(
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
    return /* @__PURE__ */ import_react61.default.createElement(
      import_components58.View,
      {
        className: (0, import_classnames55.default)(
          "main",
          "at-calendar-slider__main",
          `at-calendar-slider__main--${process.env.TARO_ENV}`
        ),
        onTouchEnd: handleTouchEnd,
        onTouchMove: handleTouchMove,
        onTouchStart: handleTouchStart
      },
      /* @__PURE__ */ import_react61.default.createElement(day_list_default, null),
      /* @__PURE__ */ import_react61.default.createElement(
        import_components58.View,
        {
          className: (0, import_classnames55.default)("main__body  body", {
            "main__body--slider": isSwiper,
            "main__body--animate": isAnimate
          }),
          style: {
            transform: isSwiper ? `translateX(-100%) translate3d(${offsetSize},0,0)` : "",
            WebkitTransform: isSwiper ? `translateX(-100%) translate3d(${offsetSize}px,0,0)` : ""
          }
        },
        /* @__PURE__ */ import_react61.default.createElement(import_components58.View, { className: "body__slider body__slider--pre" }, /* @__PURE__ */ import_react61.default.createElement(date_list_default, { list: listGroup[0].list })),
        /* @__PURE__ */ import_react61.default.createElement(import_components58.View, { className: "body__slider body__slider--now" }, /* @__PURE__ */ import_react61.default.createElement(
          date_list_default,
          {
            list: listGroup[1].list,
            onClick: onDayClick,
            onLongClick
          }
        )),
        /* @__PURE__ */ import_react61.default.createElement(import_components58.View, { className: "body__slider body__slider--next" }, /* @__PURE__ */ import_react61.default.createElement(date_list_default, { list: listGroup[2].list }))
      )
    );
  }
  return /* @__PURE__ */ import_react61.default.createElement(
    import_components58.View,
    {
      className: (0, import_classnames55.default)(
        "main",
        "at-calendar-slider__main",
        `at-calendar-slider__main--${process.env.TARO_ENV}`
      )
    },
    /* @__PURE__ */ import_react61.default.createElement(day_list_default, null),
    /* @__PURE__ */ import_react61.default.createElement(
      import_components58.Swiper,
      {
        circular: true,
        current: 1,
        skipHiddenItemLayout: true,
        className: (0, import_classnames55.default)("main__body"),
        onChange: handleChange,
        vertical: isVertical,
        onAnimationFinish: handleAnimateFinish,
        onTouchEnd: handleSwipeTouchEnd,
        onTouchStart: handleSwipeTouchStart
      },
      listGroup.map((item, key) => /* @__PURE__ */ import_react61.default.createElement(import_components58.SwiperItem, { key, itemId: key.toString() }, /* @__PURE__ */ import_react61.default.createElement(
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
var import_classnames56 = __toESM(require("classnames"));
var import_dayjs4 = __toESM(require("dayjs"));
var import_react62 = __toESM(require("react"));
var import_components59 = require("@tarojs/components");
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
  const dayjsDate = (0, import_dayjs4.default)(generateDate);
  const dayjsMinDate = !!minDate && (0, import_dayjs4.default)(minDate);
  const dayjsMaxDate = !!maxDate && (0, import_dayjs4.default)(maxDate);
  const isMinMonth = dayjsMinDate && dayjsMinDate.startOf("month").isSame(dayjsDate);
  const isMaxMonth = dayjsMaxDate && dayjsMaxDate.startOf("month").isSame(dayjsDate);
  const minDateValue = dayjsMinDate ? dayjsMinDate.format("YYYY-MM") : "";
  const maxDateValue = dayjsMaxDate ? dayjsMaxDate.format("YYYY-MM") : "";
  return /* @__PURE__ */ import_react62.default.createElement(import_components59.View, { className: "at-calendar__controller controller" }, hideArrow ? null : /* @__PURE__ */ import_react62.default.createElement(
    import_components59.View,
    {
      className: (0, import_classnames56.default)("controller__arrow controller__arrow--left", {
        "controller__arrow--disabled": isMinMonth
      }),
      onClick: () => onPreMonth(isMinMonth)
    }
  ), /* @__PURE__ */ import_react62.default.createElement(
    import_components59.Picker,
    {
      mode: "date",
      fields: "month",
      end: maxDateValue,
      start: minDateValue,
      onChange: onSelectDate,
      value: dayjsDate.format("YYYY-MM")
    },
    /* @__PURE__ */ import_react62.default.createElement(import_components59.Text, { className: "controller__info" }, dayjsDate.format(monthFormat))
  ), hideArrow ? null : /* @__PURE__ */ import_react62.default.createElement(
    import_components59.View,
    {
      className: (0, import_classnames56.default)("controller__arrow controller__arrow--right", {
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
      const dayjsStart = (0, import_dayjs5.default)();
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
      const dayjsStart = (0, import_dayjs5.default)(cStart);
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      end = cEnd ? (0, import_dayjs5.default)(cEnd).startOf("day").valueOf() : start;
    } else {
      const dayjsStart = (0, import_dayjs5.default)(date);
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      end = start;
    }
    return {
      generateDate: generateDateValue,
      selectedDate: getSelectedDate(start, end)
    };
  };
  const [generateDate, setGenerateDate] = (0, import_react63.useState)(
    () => getInitializeState(currentDate, isMultiSelect).generateDate
  );
  const [selectedDate, setSelectedDate] = (0, import_react63.useState)(
    () => getInitializeState(currentDate, isMultiSelect).selectedDate
  );
  const prevCurrentDateRef = (0, import_react63.useRef)(currentDate);
  const prevIsMultiSelectRef = (0, import_react63.useRef)(isMultiSelect);
  (0, import_react63.useEffect)(() => {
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
    const _generateDate = (0, import_dayjs5.default)(generateDate).add(vectorCount, "month");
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
    const _generateDate = (0, import_dayjs5.default)(value);
    const _generateDateValue = _generateDate.valueOf();
    if (generateDate === _generateDateValue) return;
    triggerChangeDate(_generateDate);
    setGenerateDate(_generateDateValue);
  };
  const notifySelectedDate = (selectDate) => {
    if (typeof onSelectDate === "function") {
      const info = {
        start: (0, import_dayjs5.default)(selectDate.start).format(format)
      };
      if (selectDate.end) {
        info.end = (0, import_dayjs5.default)(selectDate.end).format(format);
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
    if (minDate && day.isBefore((0, import_dayjs5.default)(minDate).startOf("day"))) return true;
    if (maxDate && day.isAfter((0, import_dayjs5.default)(maxDate).startOf("day"))) return true;
    if (validDates && validDates.length > 0) {
      const included = validDates.some(
        (d) => (0, import_dayjs5.default)(d.value).startOf("day").isSame(day)
      );
      if (!included) return true;
    }
    if (typeof disabledDate === "function" && disabledDate(day)) return true;
    return false;
  };
  const rangeHasDisabledDate = (startUnix, endUnix) => {
    let cursor = (0, import_dayjs5.default)(Math.min(startUnix, endUnix)).startOf("day");
    const end = (0, import_dayjs5.default)(Math.max(startUnix, endUnix)).startOf("day");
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
    const dayjsDate = (0, import_dayjs5.default)(value);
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
  return /* @__PURE__ */ import_react63.default.createElement(import_components60.View, { className: (0, import_classnames57.default)("at-calendar", className) }, /* @__PURE__ */ import_react63.default.createElement(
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
  ), /* @__PURE__ */ import_react63.default.createElement(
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
var import_classnames58 = __toESM(require("classnames"));
var import_prop_types51 = __toESM(require("prop-types"));
var import_react64 = __toESM(require("react"));
var import_components61 = require("@tarojs/components");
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
  const rootClass = (0, import_classnames58.default)("at-fab", className, {
    [`at-fab--${size}`]: size
  });
  return /* @__PURE__ */ import_react64.default.createElement(import_components61.View, { className: rootClass, onClick: handleClick }, children);
}
AtFab.propTypes = {
  size: import_prop_types51.default.oneOf(["normal", "small"]),
  onClick: import_prop_types51.default.func
};
var fab_default = AtFab;

// src/components/config-provider/index.tsx
var import_merge = __toESM(require("lodash/merge"));
var import_react65 = __toESM(require("react"));
function ConfigProvider({
  locale,
  children
}) {
  const mergedLocale = (0, import_react65.useMemo)(() => (0, import_merge.default)({}, defaultLocale, locale), [locale]);
  return /* @__PURE__ */ import_react65.default.createElement(ConfigContext.Provider, { value: { locale: mergedLocale } }, children);
}

// src/common/component.tsx
var import_react66 = require("react");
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
var AtComponent = class extends import_react66.Component {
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AtAccordion,
  AtActionSheet,
  AtActionSheetItem,
  AtActivityIndicator,
  AtAvatar,
  AtBadge,
  AtButton,
  AtCalendar,
  AtCard,
  AtCheckbox,
  AtComponent,
  AtCountdown,
  AtCurtain,
  AtDivider,
  AtDrawer,
  AtFab,
  AtFloatLayout,
  AtForm,
  AtGrid,
  AtIcon,
  AtImagePicker,
  AtIndexes,
  AtInput,
  AtInputNumber,
  AtList,
  AtListItem,
  AtLoadMore,
  AtLoading,
  AtMessage,
  AtModal,
  AtModalAction,
  AtModalContent,
  AtModalHeader,
  AtNavBar,
  AtNoticebar,
  AtPagination,
  AtProgress,
  AtRadio,
  AtRange,
  AtRate,
  AtSearchBar,
  AtSegmentedControl,
  AtSlider,
  AtSteps,
  AtSwipeAction,
  AtSwitch,
  AtTabBar,
  AtTabs,
  AtTabsPane,
  AtTag,
  AtTextarea,
  AtTimeline,
  AtToast,
  ConfigProvider,
  enUS,
  zhCN
});
//# sourceMappingURL=index.js.map