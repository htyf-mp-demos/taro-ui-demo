import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, Text, View } from "@tarojs/components";
import { handleTouchScroll } from "../../common/utils";
function AtFloatLayout({
  title = "",
  isOpened = false,
  scrollY = true,
  scrollX = false,
  scrollWithAnimation = false,
  scrollTop,
  scrollLeft,
  upperThreshold,
  lowerThreshold,
  closeOnClickOverlay = true,
  position = "bottom",
  className,
  children,
  onClose,
  onScroll,
  onScrollToLower,
  onScrollToUpper
}) {
  const [_isOpened, setIsOpened] = useState(isOpened);
  const prevIsOpenedPropRef = useRef(isOpened);
  useEffect(() => {
    if (prevIsOpenedPropRef.current !== isOpened) {
      handleTouchScroll(isOpened);
      prevIsOpenedPropRef.current = isOpened;
    }
    setIsOpened((prev) => isOpened !== prev ? isOpened : prev);
  }, [isOpened]);
  const handleClose = (e) => {
    if (typeof onClose === "function") {
      onClose(e);
    }
  };
  const close = (e) => {
    setIsOpened(false);
    handleClose(e);
  };
  const handleOverlayClick = (e) => {
    if (closeOnClickOverlay) {
      close(e);
    }
  };
  const handleTouchMove = (e) => {
    e.stopPropagation();
  };
  const rootClass = classNames(
    "at-float-layout",
    {
      "at-float-layout--active": _isOpened,
      "at-float-layout--top": position === "top"
    },
    className
  );
  return /* @__PURE__ */ React.createElement(View, { className: rootClass, onTouchMove: handleTouchMove }, /* @__PURE__ */ React.createElement(View, { onClick: handleOverlayClick, className: "at-float-layout__overlay" }), /* @__PURE__ */ React.createElement(View, { className: "at-float-layout__container layout" }, title ? /* @__PURE__ */ React.createElement(View, { className: "layout-header" }, /* @__PURE__ */ React.createElement(Text, { className: "layout-header__title" }, title), /* @__PURE__ */ React.createElement(View, { className: "layout-header__btn-close", onClick: close })) : null, /* @__PURE__ */ React.createElement(View, { className: "layout-body" }, /* @__PURE__ */ React.createElement(
    ScrollView,
    {
      scrollY,
      scrollX,
      scrollTop,
      scrollLeft,
      upperThreshold,
      lowerThreshold,
      scrollWithAnimation,
      onScroll,
      onScrollToLower,
      onScrollToUpper,
      className: "layout-body__content"
    },
    children
  ))));
}
AtFloatLayout.propTypes = {
  title: PropTypes.string,
  isOpened: PropTypes.bool,
  scrollY: PropTypes.bool,
  scrollX: PropTypes.bool,
  scrollTop: PropTypes.number,
  scrollLeft: PropTypes.number,
  upperThreshold: PropTypes.number,
  lowerThreshold: PropTypes.number,
  scrollWithAnimation: PropTypes.bool,
  closeOnClickOverlay: PropTypes.bool,
  position: PropTypes.oneOf(["top", "bottom"]),
  onClose: PropTypes.func,
  onScroll: PropTypes.func,
  onScrollToLower: PropTypes.func,
  onScrollToUpper: PropTypes.func
};
var float_layout_default = AtFloatLayout;
export {
  float_layout_default as default
};
//# sourceMappingURL=index.js.map