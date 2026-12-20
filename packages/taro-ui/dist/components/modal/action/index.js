import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
function AtModalAction({
  isSimple = false,
  className,
  children
}) {
  const rootClass = classNames(
    "at-modal__footer",
    {
      "at-modal__footer--simple": isSimple
    },
    className
  );
  return /* @__PURE__ */ React.createElement(View, { className: rootClass }, /* @__PURE__ */ React.createElement(View, { className: "at-modal__action" }, children));
}
AtModalAction.propTypes = {
  isSimple: PropTypes.bool
};
var action_default = AtModalAction;
export {
  action_default as default
};
//# sourceMappingURL=index.js.map