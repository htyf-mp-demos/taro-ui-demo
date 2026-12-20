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
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { isTest, mergeStyle, uuid } from "../../common/utils";
const ENV = Taro.getEnv();
const MIN_DISTANCE = 100;
const MAX_INTERVAL = 10;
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
  const tabIdRef = useRef(isTest() ? "tabs-AOTU2018" : uuid());
  const touchDotRef = useRef(0);
  const timerRef = useRef(null);
  const intervalRef = useRef(0);
  const isMovingRef = useRef(false);
  const tabHeaderRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    _scrollLeft: 0,
    _scrollTop: 0,
    _scrollIntoView: ""
  });
  const getTabHeaderRef = () => {
    if (ENV === Taro.ENV_TYPE.WEB) {
      tabHeaderRef.current = document.getElementById(tabIdRef.current);
    }
  };
  const updateState = (idx) => {
    var _a;
    if (scroll) {
      switch (ENV) {
        case Taro.ENV_TYPE.WEAPP:
        case Taro.ENV_TYPE.ALIPAY:
        case Taro.ENV_TYPE.SWAN: {
          const index = Math.max(idx - 1, 0);
          setScrollState((prev) => __spreadProps(__spreadValues({}, prev), {
            _scrollIntoView: `tab${tabIdRef.current}${index}`
          }));
          break;
        }
        case Taro.ENV_TYPE.WEB: {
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
  useEffect(() => {
    getTabHeaderRef();
    updateState(current);
    return () => {
      tabHeaderRef.current = null;
    };
  }, []);
  const prevScrollRef = useRef(scroll);
  const prevCurrentRef = useRef(current);
  const isMountRef = useRef(true);
  useEffect(() => {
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
    const itemCls = classNames({
      "at-tabs__item": true,
      "at-tabs__item--active": current === idx
    });
    return /* @__PURE__ */ React.createElement(
      View,
      {
        className: itemCls,
        id: `tab${tabIdRef.current}${idx}`,
        key: `at-tabs-item-${idx}`,
        onClick: (event) => handleClick(idx, event)
      },
      item.title,
      /* @__PURE__ */ React.createElement(View, { className: "at-tabs__item-underline" })
    );
  });
  const rootCls = classNames(
    {
      "at-tabs": true,
      "at-tabs--scroll": scroll,
      [`at-tabs--${tabDirection}`]: true,
      [`at-tabs--${ENV}`]: true
    },
    className
  );
  const scrollX = tabDirection === "horizontal";
  const scrollY = tabDirection === "vertical";
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: mergeStyle(heightStyle, customStyle) }, scroll ? /* @__PURE__ */ React.createElement(
    ScrollView,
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
  ) : /* @__PURE__ */ React.createElement(View, { id: tabIdRef.current, className: "at-tabs__header" }, tabItems), /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-tabs__body",
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onTouchMove: handleTouchMove,
      style: mergeStyle(bodyStyle, heightStyle)
    },
    /* @__PURE__ */ React.createElement(View, { className: "at-tabs__underline", style: underlineStyle }),
    children
  ));
}
AtTabs.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  height: PropTypes.string,
  tabDirection: PropTypes.oneOf(["horizontal", "vertical"]),
  current: PropTypes.number,
  swipeable: PropTypes.bool,
  scroll: PropTypes.bool,
  animated: PropTypes.bool,
  tabList: PropTypes.array,
  onClick: PropTypes.func
};
var tabs_default = AtTabs;
export {
  tabs_default as default
};
//# sourceMappingURL=index.js.map