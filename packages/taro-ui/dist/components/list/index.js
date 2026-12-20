import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
function AtList({
  hasBorder = true,
  className,
  children
}) {
  const rootClass = classNames(
    "at-list",
    {
      "at-list--no-border": !hasBorder
    },
    className
  );
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, children);
}
AtList.propTypes = {
  hasBorder: PropTypes.bool
};
var list_default = AtList;
export {
  list_default as default
};
//# sourceMappingURL=index.js.map