import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
function formatNum(num) {
  return num <= 9 ? `0${num}` : `${num}`;
}
function AtCountdownItem({
  num = 0,
  separator = ":"
}) {
  return /* @__PURE__ */ React.createElement(View, { className: "at-countdown__item" }, /* @__PURE__ */ React.createElement(View, { className: "at-countdown__time-box" }, /* @__PURE__ */ React.createElement(Text, { className: "at-countdown__time" }, formatNum(num))), /* @__PURE__ */ React.createElement(Text, { className: "at-countdown__separator" }, separator));
}
AtCountdownItem.propTypes = {
  num: PropTypes.number.isRequired,
  separator: PropTypes.string
};
var item_default = AtCountdownItem;
export {
  item_default as default
};
//# sourceMappingURL=index.js.map