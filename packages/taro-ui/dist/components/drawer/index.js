import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";
import { View } from "@tarojs/components";
import AtList from "../list/index";
import AtListItem from "../list/item/index";
function AtDrawer({
  show = false,
  mask = true,
  width = "",
  right = false,
  items = [],
  className,
  children,
  onItemClick,
  onClose
}) {
  const [animShow, setAnimShow] = useState(false);
  const [_show, setShow] = useState(show);
  const showStateRef = useRef(show);
  const isMountRef = useRef(true);
  const hideTimerRef = useRef();
  const showTimerRef = useRef();
  const onHide = () => {
    setShow(false);
    onClose && onClose();
  };
  const animHide = () => {
    setAnimShow(false);
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = setTimeout(() => {
      onHide();
    }, 300);
  };
  const runAnimShow = () => {
    setShow(true);
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
    }
    showTimerRef.current = setTimeout(() => {
      setAnimShow(true);
    }, 200);
  };
  useEffect(() => {
    showStateRef.current = _show;
  }, [_show]);
  useEffect(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      if (show) {
        runAnimShow();
      }
      return;
    }
    if (show !== showStateRef.current) {
      show ? runAnimShow() : animHide();
    }
  }, [show]);
  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      if (showTimerRef.current) {
        clearTimeout(showTimerRef.current);
      }
    };
  }, []);
  const onItemClickHandler = (index) => {
    onItemClick && onItemClick(index);
    animHide();
  };
  const onMaskClick = () => {
    animHide();
  };
  const onMaskTouchMove = (e) => {
    e.stopPropagation();
  };
  const maskStyle = {
    display: mask ? "block" : "none",
    opacity: animShow ? 1 : 0
  };
  const listStyle = {
    width,
    transition: animShow ? "all 225ms cubic-bezier(0, 0, 0.2, 1)" : "all 195ms cubic-bezier(0.4, 0, 0.6, 1)"
  };
  const classObject = {
    "at-drawer--show": animShow,
    "at-drawer--right": right,
    "at-drawer--left": !right
  };
  return _show ? /* @__PURE__ */ React.createElement(View, { className: classNames(["at-drawer"], classObject, className) }, /* @__PURE__ */ React.createElement(
    View,
    {
      className: "at-drawer__mask",
      style: maskStyle,
      onClick: onMaskClick,
      onTouchMove: onMaskTouchMove,
      catchMove: true
    }
  ), /* @__PURE__ */ React.createElement(View, { className: "at-drawer__content", style: listStyle }, !!items && items.length ? /* @__PURE__ */ React.createElement(AtList, null, items.map((name, index) => /* @__PURE__ */ React.createElement(
    AtListItem,
    {
      key: `${name}-${index}`,
      "data-index": index,
      onClick: () => onItemClickHandler(index),
      title: name,
      arrow: "right"
    }
  ))) : children)) : /* @__PURE__ */ React.createElement(View, null);
}
AtDrawer.propTypes = {
  show: PropTypes.bool,
  mask: PropTypes.bool,
  width: PropTypes.string,
  items: PropTypes.arrayOf(PropTypes.string),
  onItemClick: PropTypes.func,
  onClose: PropTypes.func
};
var drawer_default = AtDrawer;
export {
  drawer_default as default
};
//# sourceMappingURL=index.js.map