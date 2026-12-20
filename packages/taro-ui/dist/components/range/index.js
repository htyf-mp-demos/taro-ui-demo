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
import { View } from "@tarojs/components";
import {
  delayQuerySelector,
  getEventDetail,
  mergeStyle
} from "../../common/utils";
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
  const widthRef = useRef(0);
  const leftRef = useRef(0);
  const deltaValueRef = useRef(max - min);
  const currentSliderRef = useRef("");
  const [{ aX, bX }, setAxis] = useState({ aX: 0, bX: 0 });
  const stateRef = useRef({ aX: 0, bX: 0 });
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
  useEffect(() => {
    updatePos();
    setValue(value);
  }, []);
  const prevValueRef = useRef(value);
  useEffect(() => {
    var _a, _b;
    updatePos();
    if (((_a = prevValueRef.current) == null ? void 0 : _a[0]) !== (value == null ? void 0 : value[0]) || ((_b = prevValueRef.current) == null ? void 0 : _b[1]) !== (value == null ? void 0 : value[1])) {
      setValue(value);
    }
    prevValueRef.current = value;
  }, [value, min, max]);
  const rootCls = classNames(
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
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle, onClick: handleClick }, /* @__PURE__ */ React.createElement(View, { className: "at-range__container", style: containerStyle }, /* @__PURE__ */ React.createElement(View, { className: "at-range__rail", style: railStyle }), /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-range__track",
      style: mergeStyle(atTrackStyle, trackStyle)
    }
  ), /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-range__slider",
      style: mergeStyle(sliderAStyle, sliderStyle),
      onTouchMove: (event) => handleTouchMove("aX", event),
      onTouchEnd: () => handleTouchEnd("aX")
    }
  ), /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-range__slider",
      style: mergeStyle(sliderBStyle, sliderStyle),
      onTouchMove: (event) => handleTouchMove("bX", event),
      onTouchEnd: () => handleTouchEnd("bX")
    }
  )));
}
AtRange.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  sliderStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  railStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  trackStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  value: PropTypes.array,
  min: PropTypes.number,
  max: PropTypes.number,
  disabled: PropTypes.bool,
  blockSize: PropTypes.number,
  onChange: PropTypes.func,
  onAfterChange: PropTypes.func
};
var range_default = AtRange;
export {
  range_default as default
};
//# sourceMappingURL=index.js.map