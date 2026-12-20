import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
import { noop } from "../../common/utils";
function AtRadio({
  customStyle = "",
  className = "",
  value = "",
  options = [],
  onClick = noop
}) {
  const handleClick = (option, event) => {
    if (option.disabled) return;
    onClick(option.value, event);
  };
  return /* @__PURE__ */ React.createElement(View, { className: classNames("at-radio", className), style: customStyle }, options.map((option) => /* @__PURE__ */ React.createElement(
    View,
    {
      key: option.value,
      onClick: (event) => handleClick(option, event),
      className: classNames({
        "at-radio__option": true,
        "at-radio__option--disabled": option.disabled
      })
    },
    /* @__PURE__ */ React.createElement(View, { className: "at-radio__option-wrap" }, /* @__PURE__ */ React.createElement(View, { className: "at-radio__option-container" }, /* @__PURE__ */ React.createElement(View, { className: "at-radio__title" }, option.label), /* @__PURE__ */ React.createElement(
      View,
      {
        className: classNames({
          "at-radio__icon": true,
          "at-radio__icon--checked": value === option.value
        })
      },
      /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-check" })
    )), option.desc && /* @__PURE__ */ React.createElement(View, { className: "at-radio__desc" }, option.desc))
  )));
}
AtRadio.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  value: PropTypes.string,
  options: PropTypes.array,
  onClick: PropTypes.func
};
var radio_default = AtRadio;
export {
  radio_default as default
};
//# sourceMappingURL=index.js.map