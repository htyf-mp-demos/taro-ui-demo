import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
function AtActionSheetFooter({
  className,
  children,
  onClick
}) {
  const handleClick = (...args) => {
    if (typeof onClick === "function") {
      onClick(...args);
    }
  };
  const rootClass = classNames("at-action-sheet__footer", className);
  return /* @__PURE__ */ React.createElement(View, { onClick: handleClick, className: rootClass }, children);
}
AtActionSheetFooter.propTypes = {
  onClick: PropTypes.func
};
var footer_default = AtActionSheetFooter;
export {
  footer_default as default
};
//# sourceMappingURL=index.js.map