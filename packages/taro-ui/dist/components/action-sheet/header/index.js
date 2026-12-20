import classNames from "classnames";
import React from "react";
import { View } from "@tarojs/components";
function AtActionSheetHeader({
  className,
  children
}) {
  const rootClass = classNames("at-action-sheet__header", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, children);
}
var header_default = AtActionSheetHeader;
export {
  header_default as default
};
//# sourceMappingURL=index.js.map