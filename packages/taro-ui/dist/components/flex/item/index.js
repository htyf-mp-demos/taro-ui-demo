import classNames from "classnames";
import _forEach from "lodash/forEach";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
function AtFlexItem(props) {
  const rootClass = ["at-col"];
  _forEach(props, (value, key) => {
    if (key === "isAuto" && value) {
      return rootClass.push("at-col--auto");
    }
    if (key === "isWrap" && value) {
      return rootClass.push("at-col--wrap");
    }
    if (key === "size" && value) {
      rootClass.push(`at-col-${value}`);
    }
    rootClass.push(`at-col__${key}--${value}`);
  });
  return /* @__PURE__ */ React.createElement(View, { className: classNames(rootClass) }, props.children);
}
AtFlexItem.propTypes = {
  isAuto: PropTypes.bool,
  isWrap: PropTypes.bool,
  align: PropTypes.oneOf(["top", "bottom", "center"]),
  size: PropTypes.oneOf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
  offset: PropTypes.oneOf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
};
var item_default = AtFlexItem;
export {
  item_default as default
};
//# sourceMappingURL=index.js.map