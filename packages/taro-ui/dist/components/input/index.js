var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useRef } from "react";
import { Input, Label, Text, View } from "@tarojs/components";
import { noop } from "../../common/utils";
function getInputProps(props) {
  const actualProps = {
    type: props.type,
    maxLength: props.maxLength || props.maxlength,
    disabled: props.disabled,
    password: false
  };
  switch (actualProps.type) {
    case "phone":
      actualProps.type = "number";
      actualProps.maxLength = 11;
      break;
    case "password":
      actualProps.type = "text";
      actualProps.password = true;
      break;
    default:
      break;
  }
  if (!props.disabled && !props.editable) {
    actualProps.disabled = true;
  }
  return actualProps;
}
function AtInput(props) {
  var _a, _b, _c, _d, _e;
  const {
    className = "",
    customStyle = "",
    value = "",
    name = "",
    placeholder = "",
    placeholderStyle = "",
    placeholderClass = "",
    title = "",
    cursorSpacing = 50,
    confirmType = "done",
    selectionStart = -1,
    selectionEnd = -1,
    adjustPosition = true,
    editable = true,
    border = true,
    error = false,
    clear = false,
    autoFocus = false,
    focus = false,
    required = false,
    cursor,
    onChange = noop,
    onFocus,
    onBlur,
    onConfirm,
    onErrorClick,
    onClick,
    onKeyboardHeightChange,
    children
  } = props;
  const inputClearing = useRef(false);
  const handleInput = (event) => onChange == null ? void 0 : onChange(event.detail.value, event);
  const handleFocus = (event) => {
    if (typeof onFocus === "function") {
      onFocus(event.detail.value, event);
    }
  };
  const handleBlur = (event) => {
    if (typeof onBlur === "function") {
      onBlur(event.detail.value, event);
    }
    if (event.type === "blur" && !inputClearing.current) {
      onChange == null ? void 0 : onChange(event.detail.value, event);
    }
    inputClearing.current = false;
  };
  const handleConfirm = (event) => {
    if (typeof onConfirm === "function") {
      onConfirm(event.detail.value, event);
    }
  };
  const handleClick = (event) => {
    if (!editable && typeof onClick === "function") {
      onClick(event);
    }
  };
  const handleClearValue = (event) => {
    inputClearing.current = true;
    onChange == null ? void 0 : onChange("", event);
  };
  const handleKeyboardHeightChange = (event) => {
    if (typeof onKeyboardHeightChange === "function") {
      onKeyboardHeightChange(event);
    }
  };
  const handleErrorClick = (event) => {
    if (typeof onErrorClick === "function") {
      onErrorClick(event);
    }
  };
  const {
    type: inputType,
    maxLength: inputMaxLength,
    disabled: inputDisabled,
    password
  } = getInputProps(__spreadProps(__spreadValues({}, props), {
    type: (_a = props.type) != null ? _a : "text",
    maxlength: (_b = props.maxlength) != null ? _b : 140,
    maxLength: (_c = props.maxLength) != null ? _c : 140,
    disabled: (_d = props.disabled) != null ? _d : false,
    editable: (_e = props.editable) != null ? _e : true
  }));
  const rootCls = classNames(
    "at-input",
    {
      "at-input--without-border": !border
    },
    className
  );
  const containerCls = classNames("at-input__container", {
    "at-input--error": error,
    "at-input--disabled": inputDisabled
  });
  const overlayCls = classNames("at-input__overlay", {
    "at-input__overlay--hidden": !inputDisabled
  });
  const placeholderCls = classNames("placeholder", placeholderClass);
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, /* @__PURE__ */ React.createElement(View, { className: containerCls }, /* @__PURE__ */ React.createElement(View, { className: overlayCls, onClick: handleClick }), title && /* @__PURE__ */ React.createElement(
    Label,
    {
      className: `at-input__title ${required && "at-input__title--required"}`,
      for: name
    },
    title
  ), /* @__PURE__ */ React.createElement(
    Input,
    {
      className: "at-input__input",
      id: name,
      name,
      type: inputType,
      disabled: inputDisabled,
      password,
      placeholderStyle,
      placeholderClass: placeholderCls,
      placeholder,
      cursorSpacing,
      maxlength: inputMaxLength,
      autoFocus,
      focus,
      value,
      confirmType,
      cursor,
      selectionStart,
      selectionEnd,
      adjustPosition,
      onInput: handleInput,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onConfirm: handleConfirm,
      onKeyboardHeightChange: handleKeyboardHeightChange
    }
  ), clear && value && /* @__PURE__ */ React.createElement(View, { className: "at-input__icon", onTouchEnd: handleClearValue }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-close-circle at-input__icon-close" })), error && /* @__PURE__ */ React.createElement(View, { className: "at-input__icon", onTouchStart: handleErrorClick }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-alert-circle at-input__icon-alert" })), /* @__PURE__ */ React.createElement(View, { className: "at-input__children" }, children)));
}
AtInput.propTypes = {
  className: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  customStyle: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  name: PropTypes.string,
  placeholder: PropTypes.string,
  placeholderStyle: PropTypes.string,
  placeholderClass: PropTypes.string,
  title: PropTypes.string,
  confirmType: PropTypes.string,
  cursor: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  selectionStart: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  selectionEnd: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  adjustPosition: PropTypes.bool,
  cursorSpacing: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  maxlength: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  maxLength: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  type: PropTypes.string,
  disabled: PropTypes.bool,
  border: PropTypes.bool,
  editable: PropTypes.bool,
  error: PropTypes.bool,
  clear: PropTypes.bool,
  autoFocus: PropTypes.bool,
  focus: PropTypes.bool,
  onChange: PropTypes.func,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
  onConfirm: PropTypes.func,
  onErrorClick: PropTypes.func,
  onClick: PropTypes.func,
  required: PropTypes.bool
};
var input_default = AtInput;
export {
  input_default as default
};
//# sourceMappingURL=index.js.map