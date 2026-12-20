import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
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
  return /* @__PURE__ */ React.createElement(View, { className: classNames(rootClassName, className), style: customStyle }, children, dot ? /* @__PURE__ */ React.createElement(View, { className: "at-badge__dot" }) : val !== "" && /* @__PURE__ */ React.createElement(View, { className: "at-badge__num" }, val));
}
AtBadge.propTypes = {
  dot: PropTypes.bool,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  maxValue: PropTypes.number,
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string])
};
export {
  AtBadge as default
};
//# sourceMappingURL=index.js.map