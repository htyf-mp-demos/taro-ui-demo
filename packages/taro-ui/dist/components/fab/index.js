import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
function AtFab({
  size = "normal",
  className,
  children,
  onClick
}) {
  const handleClick = (e) => {
    if (typeof onClick === "function") {
      onClick(e);
    }
  };
  const rootClass = classNames("at-fab", className, {
    [`at-fab--${size}`]: size
  });
  return /* @__PURE__ */ React.createElement(View, { className: rootClass, onClick: handleClick }, children);
}
AtFab.propTypes = {
  size: PropTypes.oneOf(["normal", "small"]),
  onClick: PropTypes.func
};
var fab_default = AtFab;
export {
  fab_default as default
};
//# sourceMappingURL=index.js.map