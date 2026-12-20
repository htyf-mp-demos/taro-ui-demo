import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
import { noop } from "../../common/utils";
function AtCheckbox({
  customStyle = "",
  className = "",
  options = [],
  selectedList = [],
  onChange = noop
}) {
  const handleClick = (option) => {
    const { disabled, value } = option;
    if (disabled) return;
    const selectedSet = new Set(selectedList);
    if (!selectedSet.has(value)) {
      selectedSet.add(value);
    } else {
      selectedSet.delete(value);
    }
    onChange([...selectedSet], value);
  };
  const rootCls = classNames("at-checkbox", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, options.map((option) => {
    const { value, disabled, label, desc } = option;
    const optionCls = classNames("at-checkbox__option", {
      "at-checkbox__option--disabled": disabled,
      "at-checkbox__option--selected": selectedList.includes(value)
    });
    return /* @__PURE__ */ React.createElement(
      View,
      {
        className: optionCls,
        key: value,
        onClick: () => handleClick(option)
      },
      /* @__PURE__ */ React.createElement(View, { className: "at-checkbox__option-wrap" }, /* @__PURE__ */ React.createElement(View, { className: "at-checkbox__option-cnt" }, /* @__PURE__ */ React.createElement(View, { className: "at-checkbox__icon-cnt" }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-check" })), /* @__PURE__ */ React.createElement(View, { className: "at-checkbox__title" }, label)), desc && /* @__PURE__ */ React.createElement(View, { className: "at-checkbox__desc" }, desc))
    );
  }));
}
AtCheckbox.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  options: PropTypes.array,
  selectedList: PropTypes.array,
  onChange: PropTypes.func
};
var checkbox_default = AtCheckbox;
export {
  checkbox_default as default
};
//# sourceMappingURL=index.js.map