import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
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
  const rootClass = classNames(
    "at-progress",
    {
      [`at-progress--${status}`]: !!status
    },
    className
  );
  const iconClass = classNames("at-icon", {
    "at-icon-close-circle": status === "error",
    "at-icon-check-circle": status === "success"
  });
  const progressStyle = {
    width: percent && `${+percent}%`,
    height: strokeWidth && `${+strokeWidth}px`,
    backgroundColor: color
  };
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, /* @__PURE__ */ React.createElement(View, { className: "at-progress__outer" }, /* @__PURE__ */ React.createElement(View, { className: "at-progress__outer-inner" }, /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-progress__outer-inner-background",
      style: progressStyle
    }
  ))), !isHidePercent && /* @__PURE__ */ React.createElement(View, { className: "at-progress__content" }, !status || status === "progress" ? `${percent}%` : /* @__PURE__ */ React.createElement(Text, { className: iconClass })));
}
AtProgress.propTypes = {
  color: PropTypes.string,
  status: PropTypes.string,
  percent: PropTypes.number,
  strokeWidth: PropTypes.number,
  isHidePercent: PropTypes.bool
};
export {
  AtProgress as default
};
//# sourceMappingURL=index.js.map