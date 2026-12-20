import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { View } from "@tarojs/components";
import { noop } from "../../common/utils";
function AtCurtain({
  className = "",
  customStyle = "",
  isOpened = false,
  closeBtnPosition = "bottom",
  onClose = noop,
  children
}) {
  const handleClose = (e) => {
    e.stopPropagation();
    onClose(e);
  };
  const stopPropagation = (e) => {
    e.stopPropagation();
  };
  const curtainClass = classNames(
    {
      "at-curtain": true,
      "at-curtain--closed": !isOpened
    },
    className
  );
  const btnCloseClass = classNames({
    "at-curtain__btn-close": true,
    [`at-curtain__btn-close--${closeBtnPosition}`]: closeBtnPosition
  });
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: curtainClass,
      style: customStyle,
      onClick: stopPropagation
    },
    /* @__PURE__ */ React.createElement(View, { className: "at-curtain__container" }, /* @__PURE__ */ React.createElement(View, { className: "at-curtain__body" }, children, /* @__PURE__ */ React.createElement(View, { className: btnCloseClass, onClick: handleClose })))
  );
}
AtCurtain.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  isOpened: PropTypes.bool,
  closeBtnPosition: PropTypes.string,
  onClose: PropTypes.func
};
var curtain_default = AtCurtain;
export {
  curtain_default as default
};
//# sourceMappingURL=index.js.map