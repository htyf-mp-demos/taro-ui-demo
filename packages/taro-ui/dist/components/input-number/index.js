import classNames from "classnames";
import _toString from "lodash/toString";
import PropTypes from "prop-types";
import React from "react";
import { Input, Text, View } from "@tarojs/components";
import { noop, pxTransform } from "../../common/utils";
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
  const rootCls = classNames(
    "at-input-number",
    {
      "at-input-number--lg": size === "large"
    },
    className
  );
  const minusBtnCls = classNames("at-input-number__btn", {
    "at-input-number--disabled": inputValue !== null && inputValue <= min || disabled
  });
  const plusBtnCls = classNames("at-input-number__btn", {
    "at-input-number--disabled": inputValue !== null && inputValue >= max || disabled
  });
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, /* @__PURE__ */ React.createElement(
    View,
    {
      className: minusBtnCls,
      onClick: (e) => handleClick("minus", e)
    },
    /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-subtract at-input-number__btn-subtract" })
  ), /* @__PURE__ */ React.createElement(
    Input,
    {
      className: "at-input-number__input",
      style: inputStyle,
      type,
      value: inputValue !== null ? String(inputValue) : "",
      disabled: disabledInput || disabled,
      onInput: handleInput,
      onBlur: handleBlur
    }
  ), /* @__PURE__ */ React.createElement(
    View,
    {
      className: plusBtnCls,
      onClick: (e) => handleClick("plus", e)
    },
    /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-add at-input-number__btn-add" })
  ));
}
AtInputNumber.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  type: PropTypes.oneOf(["number", "digit"]),
  disabled: PropTypes.bool,
  width: PropTypes.number,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  size: PropTypes.oneOf(["normal", "large"]),
  disabledInput: PropTypes.bool,
  changeOnBlur: PropTypes.bool,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  onErrorInput: PropTypes.func
};
var input_number_default = AtInputNumber;
export {
  input_number_default as default
};
//# sourceMappingURL=index.js.map