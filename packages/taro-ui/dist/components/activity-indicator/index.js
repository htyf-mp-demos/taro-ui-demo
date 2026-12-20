import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
import AtLoading from "../loading/index";
function AtActivityIndicator({
  color = "",
  size = 0,
  mode = "normal",
  content = "",
  className = "",
  isOpened = true
}) {
  const rootClass = classNames(
    "at-activity-indicator",
    {
      "at-activity-indicator--center": mode === "center",
      "at-activity-indicator--isopened": isOpened
    },
    className
  );
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, /* @__PURE__ */ React.createElement(View, { className: "at-activity-indicator__body" }, /* @__PURE__ */ React.createElement(AtLoading, { size, color })), content && /* @__PURE__ */ React.createElement(Text, { className: "at-activity-indicator__content" }, content));
}
AtActivityIndicator.propTypes = {
  size: PropTypes.number,
  mode: PropTypes.string,
  color: PropTypes.string,
  content: PropTypes.string,
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  isOpened: PropTypes.bool
};
var activity_indicator_default = AtActivityIndicator;
export {
  activity_indicator_default as default
};
//# sourceMappingURL=index.js.map