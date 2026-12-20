import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Textarea, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { noop, pxTransform } from "../../common/utils";
function getMaxLength(maxLength, textOverflowForbidden) {
  if (!textOverflowForbidden) {
    return maxLength + 500;
  }
  return maxLength;
}
function AtTextarea({
  customStyle = "",
  className = "",
  cursorSpacing = 100,
  maxLength = 200,
  placeholder = "",
  disabled = false,
  autoFocus = false,
  focus = false,
  showConfirmBar = false,
  selectionStart = -1,
  selectionEnd = -1,
  count = true,
  fixed = false,
  height = "",
  textOverflowForbidden = true,
  value,
  placeholderStyle,
  placeholderClass,
  onChange = noop,
  onFocus,
  onBlur,
  onConfirm,
  onLinechange
}) {
  const ENV = Taro.getEnv();
  const handleInput = (event) => {
    onChange(event.detail.value, event);
  };
  const handleFocus = (event) => {
    onFocus && onFocus(event);
  };
  const handleBlur = (event) => {
    onBlur && onBlur(event);
  };
  const handleConfirm = (event) => {
    onConfirm && onConfirm(event);
  };
  const handleLinechange = (event) => {
    onLinechange && onLinechange(event);
  };
  const _maxLength = parseInt(maxLength.toString());
  const actualMaxLength = getMaxLength(_maxLength, textOverflowForbidden);
  const textareaStyle = height ? `height:${pxTransform(Number(height))}` : "";
  const rootCls = classNames(
    "at-textarea",
    `at-textarea--${ENV}`,
    {
      "at-textarea--error": _maxLength < (value || "").length
    },
    className
  );
  const placeholderCls = classNames("placeholder", placeholderClass);
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, /* @__PURE__ */ React.createElement(
    Textarea,
    {
      className: "at-textarea__textarea",
      style: textareaStyle,
      placeholderStyle,
      placeholderClass: placeholderCls,
      cursorSpacing,
      value: value || "",
      maxlength: actualMaxLength,
      placeholder,
      disabled,
      autoFocus,
      focus,
      showConfirmBar,
      selectionStart,
      selectionEnd,
      fixed,
      onInput: handleInput,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onConfirm: handleConfirm,
      onLineChange: handleLinechange
    }
  ), count && /* @__PURE__ */ React.createElement(View, { className: "at-textarea__counter" }, (value || "").length, "/", _maxLength));
}
AtTextarea.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  value: PropTypes.string,
  cursorSpacing: PropTypes.number,
  maxLength: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  placeholderClass: PropTypes.string,
  placeholderStyle: PropTypes.string,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  autoFocus: PropTypes.bool,
  focus: PropTypes.bool,
  showConfirmBar: PropTypes.bool,
  selectionStart: PropTypes.number,
  selectionEnd: PropTypes.number,
  count: PropTypes.bool,
  textOverflowForbidden: PropTypes.bool,
  fixed: PropTypes.bool,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onLinechange: PropTypes.func,
  onChange: PropTypes.func.isRequired,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
  onConfirm: PropTypes.func
};
var textarea_default = AtTextarea;
export {
  textarea_default as default
};
//# sourceMappingURL=index.js.map