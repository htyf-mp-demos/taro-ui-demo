import classNames from "classnames";
import React from "react";
import { View } from "@tarojs/components";
function AtActionSheetBody({
  className,
  children
}) {
  const rootClass = classNames("at-action-sheet__body", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, children);
}
var body_default = AtActionSheetBody;
export {
  body_default as default
};
//# sourceMappingURL=index.js.map