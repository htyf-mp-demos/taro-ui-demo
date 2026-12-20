import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useLayoutEffect, useRef, useState } from "react";
import { Text, View } from "@tarojs/components";
import { delayQuerySelector, uuid } from "../../common/utils";
function AtAccordion({
  open = false,
  customStyle = "",
  className = "",
  title = "",
  note = "",
  icon = { value: "" },
  hasBorder = true,
  isAnimation = true,
  children,
  onClick
}) {
  const isCompletedRef = useRef(true);
  const [componentId] = useState(() => uuid());
  const [wrapperHeight, setWrapperHeight] = useState(null);
  const [startOpen, setStartOpen] = useState(false);
  const [, setRenderEpoch] = useState(0);
  const prevOpenRef = useRef(open);
  const toggleWithAnimation = (wasOpen) => {
    if (!isCompletedRef.current || !isAnimation) return;
    isCompletedRef.current = false;
    delayQuerySelector(`#at-accordion__body-${componentId}`, 0).then((rect) => {
      const height = parseInt(rect[0].height.toString()) || 0;
      const startHeight = wasOpen ? height : 0;
      const endHeight = wasOpen ? 0 : height;
      setStartOpen(false);
      setWrapperHeight(startHeight);
      setTimeout(() => {
        setWrapperHeight(endHeight);
        setTimeout(() => {
          isCompletedRef.current = true;
          setWrapperHeight(null);
          setRenderEpoch((epoch) => epoch + 1);
        }, 700);
      }, 100);
    });
  };
  useLayoutEffect(() => {
    if (prevOpenRef.current !== open) {
      setStartOpen(!!open && !prevOpenRef.current && !!isAnimation);
      toggleWithAnimation(prevOpenRef.current);
      prevOpenRef.current = open;
    }
  }, [open, isAnimation]);
  const handleClick = (event) => {
    if (!isCompletedRef.current) return;
    onClick && onClick(!open, event);
  };
  const rootCls = classNames("at-accordion", className);
  const prefixClass = icon && icon.prefixClass || "at-icon";
  const iconCls = classNames({
    [prefixClass]: true,
    [`${prefixClass}-${icon && icon.value}`]: icon && icon.value,
    "at-accordion__icon": true
  });
  const headerCls = classNames("at-accordion__header", {
    "at-accordion__header--noborder": !hasBorder
  });
  const arrowCls = classNames("at-accordion__arrow", {
    "at-accordion__arrow--folded": !!open
  });
  const contentCls = classNames("at-accordion__content", {
    "at-accordion__content--inactive": !open && isCompletedRef.current || startOpen
  });
  const iconStyle = {
    color: icon && icon.color || "",
    fontSize: icon && `${icon.size}px` || ""
  };
  const contentStyle = {};
  if (!isCompletedRef.current && wrapperHeight !== null) {
    contentStyle.height = `${wrapperHeight}px`;
  }
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, /* @__PURE__ */ React.createElement(View, { className: headerCls, onClick: handleClick }, icon && icon.value && /* @__PURE__ */ React.createElement(Text, { className: iconCls, style: iconStyle }), /* @__PURE__ */ React.createElement(View, { className: "at-accordion__info" }, /* @__PURE__ */ React.createElement(View, { className: "at-accordion__info__title" }, title), /* @__PURE__ */ React.createElement(View, { className: "at-accordion__info__note" }, note)), /* @__PURE__ */ React.createElement(View, { className: arrowCls }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-chevron-down" }))), /* @__PURE__ */ React.createElement(View, { style: contentStyle, className: contentCls }, /* @__PURE__ */ React.createElement(
    View,
    {
      id: `at-accordion__body-${componentId}`,
      className: "at-accordion__body"
    },
    children
  )));
}
AtAccordion.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  open: PropTypes.bool,
  isAnimation: PropTypes.bool,
  title: PropTypes.string,
  note: PropTypes.string,
  icon: PropTypes.object,
  hasBorder: PropTypes.bool,
  onClick: PropTypes.func
};
var accordion_default = AtAccordion;
export {
  accordion_default as default
};
//# sourceMappingURL=index.js.map