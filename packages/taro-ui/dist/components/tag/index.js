import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
const SIZE_CLASS = {
  normal: "normal",
  small: "small"
};
const TYPE_CLASS = {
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
    [`at-tag--${SIZE_CLASS[size]}`]: SIZE_CLASS[size],
    [`at-tag--${type}`]: TYPE_CLASS[type],
    "at-tag--disabled": disabled,
    "at-tag--active": active,
    "at-tag--circle": circle
  };
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(rootClassName, classObject, className),
      style: customStyle,
      onClick: handleClick
    },
    children
  );
}
AtTag.propTypes = {
  size: PropTypes.oneOf(["normal", "small"]),
  type: PropTypes.oneOf(["", "primary"]),
  name: PropTypes.string,
  circle: PropTypes.bool,
  active: PropTypes.bool,
  disabled: PropTypes.bool,
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  onClick: PropTypes.func
};
export {
  AtTag as default
};
//# sourceMappingURL=index.js.map