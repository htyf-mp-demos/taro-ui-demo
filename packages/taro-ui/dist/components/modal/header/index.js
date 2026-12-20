import classNames from "classnames";
import React from "react";
import { View } from "@tarojs/components";
function AtModalHeader({
  className,
  children
}) {
  const rootClass = classNames("at-modal__header", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, children);
}
var header_default = AtModalHeader;
export {
  header_default as default
};
//# sourceMappingURL=index.js.map