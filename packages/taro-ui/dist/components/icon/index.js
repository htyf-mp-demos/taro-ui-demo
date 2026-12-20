import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text } from "@tarojs/components";
import { mergeStyle, pxTransform } from "../../common/utils";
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
  return /* @__PURE__ */ React.createElement(
    Text,
    {
      className: classNames(prefixClass, iconName, className),
      style: mergeStyle(rootStyle, customStyle),
      onClick: handleClick
    }
  );
}
AtIcon.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  prefixClass: PropTypes.string,
  value: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onClick: PropTypes.func
};
export {
  AtIcon as default
};
//# sourceMappingURL=index.js.map