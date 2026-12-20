import classNames from "classnames";
import React from "react";
import { View } from "@tarojs/components";
function AtSwipeActionOptions({
  className,
  componentId,
  customStyle,
  children
}) {
  const rootClass = classNames("at-swipe-action__options", className);
  return /* @__PURE__ */ React.createElement(
    View,
    {
      id: `swipeActionOptions-${componentId}`,
      className: rootClass,
      style: customStyle
    },
    children
  );
}
var options_default = AtSwipeActionOptions;
export {
  options_default as default
};
//# sourceMappingURL=index.js.map