import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
import { mergeStyle, noop, pxTransform } from "../../common/utils";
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
  const rootCls = classNames(
    "at-segmented-control",
    {
      "at-segmented-control--disabled": disabled
    },
    className
  );
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: mergeStyle(rootStyle, customStyle) }, values.map((value, i) => /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames("at-segmented-control__item", {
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
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  current: PropTypes.number,
  color: PropTypes.string,
  fontSize: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  disabled: PropTypes.bool,
  values: PropTypes.array,
  onClick: PropTypes.func
};
var segmented_control_default = AtSegmentedControl;
export {
  segmented_control_default as default
};
//# sourceMappingURL=index.js.map