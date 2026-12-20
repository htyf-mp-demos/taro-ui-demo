import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Switch, View } from "@tarojs/components";
function AtSwitch({
  customStyle = "",
  className = "",
  title = "",
  color = "#6190e8",
  border = true,
  disabled = false,
  checked = false,
  onChange
}) {
  const handleChange = (event) => {
    const { value, checked: eventChecked } = event.detail;
    const state = typeof value === "undefined" ? eventChecked : value;
    onChange && onChange(state);
  };
  const rootCls = classNames(
    "at-switch",
    {
      "at-switch--without-border": !border
    },
    className
  );
  const containerCls = classNames("at-switch__container", {
    "at-switch--disabled": disabled
  });
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, /* @__PURE__ */ React.createElement(View, { className: "at-switch__title" }, title), /* @__PURE__ */ React.createElement(View, { className: containerCls }, /* @__PURE__ */ React.createElement(View, { className: "at-switch__mask" }), /* @__PURE__ */ React.createElement(
    Switch,
    {
      className: "at-switch__switch",
      checked,
      color,
      onChange: handleChange
    }
  )));
}
AtSwitch.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  title: PropTypes.string,
  color: PropTypes.string,
  checked: PropTypes.bool,
  border: PropTypes.bool,
  disabled: PropTypes.bool,
  onChange: PropTypes.func
};
var switch_default = AtSwitch;
export {
  switch_default as default
};
//# sourceMappingURL=index.js.map