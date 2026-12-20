import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
import { pxTransform } from "../../common/utils";
function AtLoading({ color = "", size = 0 }) {
  const loadingSize = typeof size === "string" ? size : String(size);
  const sizeStyle = {
    width: size ? `${pxTransform(parseInt(loadingSize))}` : "",
    height: size ? `${pxTransform(parseInt(loadingSize))}` : ""
  };
  const colorStyle = {
    border: color ? `1px solid ${color}` : "",
    borderColor: color ? `${color} transparent transparent transparent` : ""
  };
  const ringStyle = Object.assign({}, colorStyle, sizeStyle);
  return /* @__PURE__ */ React.createElement(View, { className: "at-loading", style: sizeStyle }, /* @__PURE__ */ React.createElement(View, { className: "at-loading__ring", style: ringStyle }), /* @__PURE__ */ React.createElement(View, { className: "at-loading__ring", style: ringStyle }), /* @__PURE__ */ React.createElement(View, { className: "at-loading__ring", style: ringStyle }));
}
AtLoading.propTypes = {
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  color: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};
var loading_default = AtLoading;
export {
  loading_default as default
};
//# sourceMappingURL=index.js.map