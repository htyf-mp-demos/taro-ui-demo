import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { Input, Text, View } from "@tarojs/components";
import { useComponentLocale } from "../../hooks/useComponentLocale";
function AtSearchBar({
  value = "",
  placeholder,
  maxLength = 140,
  fixed = false,
  focus = false,
  disabled = false,
  showActionButton = false,
  actionName,
  inputType = "text",
  className,
  customStyle,
  enableNative = true,
  onChange,
  onFocus,
  onBlur,
  onConfirm,
  onActionClick,
  onClear
}) {
  const locale = useComponentLocale("SearchBar");
  const resolvedPlaceholder = placeholder != null ? placeholder : locale.placeholder;
  const resolvedActionName = actionName != null ? actionName : locale.actionName;
  const [isFocus, setIsFocus] = useState(!!focus);
  useEffect(() => {
    setIsFocus(!!focus);
  }, [focus]);
  const handleFocus = (event) => {
    setIsFocus(true);
    onFocus && onFocus(event);
  };
  const handleBlur = (event) => {
    setIsFocus(false);
    onBlur && onBlur(event);
  };
  const handleChange = (e) => {
    onChange && onChange(e.detail.value, e);
  };
  const handleClear = (event) => {
    if (onClear) {
      onClear(event);
    } else {
      onChange && onChange("", event);
    }
  };
  const handleConfirm = (event) => {
    onConfirm && onConfirm(event);
  };
  const handleActionClick = (event) => {
    onActionClick && onActionClick(event);
  };
  const fontSize = 14;
  const rootCls = classNames(
    "at-search-bar",
    {
      "at-search-bar--fixed": fixed
    },
    className
  );
  const placeholderWrapStyle = {};
  const actionStyle = {};
  if (isFocus || !isFocus && value) {
    actionStyle.opacity = 1;
    actionStyle.marginRight = `0`;
    placeholderWrapStyle.flexGrow = 0;
  } else if (!isFocus && !value) {
    placeholderWrapStyle.flexGrow = 1;
    actionStyle.opacity = 0;
    actionStyle.marginRight = `-${(resolvedActionName.length + 1) * fontSize + fontSize / 2 + 10}px`;
  }
  if (showActionButton) {
    actionStyle.opacity = 1;
    actionStyle.marginRight = `0`;
  }
  const clearIconStyle = { display: "flex" };
  const placeholderStyle = { visibility: "hidden" };
  if (!value.length) {
    clearIconStyle.display = "none";
    placeholderStyle.visibility = "visible";
  }
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, /* @__PURE__ */ React.createElement(View, { className: "at-search-bar__input-cnt" }, /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-search-bar__placeholder-wrap",
      style: placeholderWrapStyle
    },
    /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-search" }),
    /* @__PURE__ */ React.createElement(Text, { className: "at-search-bar__placeholder", style: placeholderStyle }, isFocus ? "" : resolvedPlaceholder)
  ), /* @__PURE__ */ React.createElement(
    Input,
    {
      className: "at-search-bar__input",
      type: inputType,
      confirmType: "search",
      value,
      focus: isFocus,
      disabled,
      maxlength: maxLength,
      enableNative,
      onInput: handleChange,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onConfirm: handleConfirm
    }
  ), /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-search-bar__clear",
      style: clearIconStyle,
      onTouchStart: handleClear
    },
    /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-close-circle" })
  )), /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-search-bar__action",
      style: actionStyle,
      onClick: handleActionClick
    },
    resolvedActionName
  ));
}
AtSearchBar.propTypes = {
  value: PropTypes.string,
  placeholder: PropTypes.string,
  maxLength: PropTypes.number,
  fixed: PropTypes.bool,
  focus: PropTypes.bool,
  disabled: PropTypes.bool,
  showActionButton: PropTypes.bool,
  actionName: PropTypes.string,
  inputType: PropTypes.oneOf(["text", "number", "idcard", "digit"]),
  onChange: PropTypes.func,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
  onConfirm: PropTypes.func,
  onActionClick: PropTypes.func,
  onClear: PropTypes.func,
  enableNative: PropTypes.bool
};
var search_bar_default = AtSearchBar;
export {
  search_bar_default as default
};
//# sourceMappingURL=index.js.map