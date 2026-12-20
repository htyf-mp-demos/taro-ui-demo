import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
function AtActionSheetItem({
  className,
  children,
  onClick
}) {
  const handleClick = (args) => {
    if (typeof onClick === "function") {
      onClick(args);
    }
  };
  const rootClass = classNames("at-action-sheet__item", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootClass, onClick: handleClick }, children);
}
AtActionSheetItem.propTypes = {
  onClick: PropTypes.func
};
var item_default = AtActionSheetItem;
export {
  item_default as default
};
//# sourceMappingURL=index.js.map