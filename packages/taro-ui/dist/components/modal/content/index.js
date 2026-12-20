import classNames from "classnames";
import React from "react";
import { ScrollView } from "@tarojs/components";
function AtModalContent({
  className,
  children
}) {
  const rootClass = classNames("at-modal__content", className);
  return /* @__PURE__ */ React.createElement(ScrollView, { scrollY: true, className: rootClass }, children);
}
var content_default = AtModalContent;
export {
  content_default as default
};
//# sourceMappingURL=index.js.map