import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Form } from "@tarojs/components";
function AtForm({
  customStyle = "",
  className = "",
  reportSubmit = false,
  onSubmit,
  onReset,
  children
}) {
  const handleSubmit = (event) => {
    onSubmit && onSubmit(event);
  };
  const handleReset = (event) => {
    onReset && onReset(event);
  };
  const rootCls = classNames("at-form", className);
  return /* @__PURE__ */ React.createElement(
    Form,
    {
      className: rootCls,
      style: customStyle,
      onSubmit: handleSubmit,
      reportSubmit,
      onReset: handleReset
    },
    children
  );
}
AtForm.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  reportSubmit: PropTypes.bool,
  onSubmit: PropTypes.func,
  onReset: PropTypes.func
};
var form_default = AtForm;
export {
  form_default as default
};
//# sourceMappingURL=index.js.map