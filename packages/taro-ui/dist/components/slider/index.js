import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { Slider, View } from "@tarojs/components";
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
  const [_value, setValue] = useState(() => clampNumber(value, min, max));
  useEffect(() => {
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
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(
        {
          "at-slider": true,
          "at-slider--disabled": disabled
        },
        className
      ),
      style: customStyle
    },
    /* @__PURE__ */ React.createElement(View, { className: "at-slider__inner" }, /* @__PURE__ */ React.createElement(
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
    showValue && /* @__PURE__ */ React.createElement(View, { className: "at-slider__text" }, `${_value}`)
  );
}
AtSlider.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  value: PropTypes.number,
  disabled: PropTypes.bool,
  activeColor: PropTypes.string,
  backgroundColor: PropTypes.string,
  blockSize: PropTypes.number,
  blockColor: PropTypes.string,
  showValue: PropTypes.bool,
  onChange: PropTypes.func,
  onChanging: PropTypes.func
};
var slider_default = AtSlider;
export {
  slider_default as default
};
//# sourceMappingURL=index.js.map