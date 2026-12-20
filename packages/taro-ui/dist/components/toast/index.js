import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";
import { Image, Text, View } from "@tarojs/components";
import statusImg from "./img.json";
function AtToast({
  duration = 3e3,
  isOpened = false,
  customStyle,
  text,
  icon,
  status,
  image,
  hasMask,
  className,
  onClick,
  onClose
}) {
  const [_isOpened, setIsOpened] = useState(isOpened);
  const timerRef = useRef(null);
  const isOpenedRef = useRef(_isOpened);
  isOpenedRef.current = _isOpened;
  const clearTimmer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const handleClose = (event) => {
    if (typeof onClose === "function") {
      onClose(event);
    }
  };
  const close = () => {
    if (isOpenedRef.current) {
      setIsOpened(false);
      handleClose();
      clearTimmer();
    }
  };
  const makeTimer = (timerDuration) => {
    if (timerDuration === 0) {
      return;
    }
    timerRef.current = setTimeout(() => {
      close();
    }, +timerDuration);
  };
  useEffect(() => {
    if (isOpened) {
      makeTimer(duration || 0);
      timerRef.current = null;
    }
  }, []);
  const isMountRef = useRef(true);
  useEffect(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      return;
    }
    if (!isOpened) {
      close();
      return;
    }
    if (!isOpenedRef.current) {
      setIsOpened(true);
    } else {
      clearTimmer();
    }
    makeTimer(duration || 0);
  }, [isOpened, duration]);
  const handleClick = (event) => {
    if (status === "loading") {
      return;
    }
    if (onClick) {
      return onClick(event);
    }
    close();
  };
  const realImg = image || statusImg[status] || null;
  const isRenderIcon = !!(icon && !(image || statusImg[status]));
  const bodyClass = classNames("toast-body", {
    "at-toast__body--custom-image": image,
    "toast-body--text": !realImg && !icon,
    [`at-toast__body--${status}`]: !!status
  });
  const iconClass = classNames("at-icon", {
    [`at-icon-${icon}`]: icon
  });
  return _isOpened ? /* @__PURE__ */ React.createElement(View, { className: classNames("at-toast", className) }, hasMask && /* @__PURE__ */ React.createElement(View, { className: "at-toast__overlay" }), /* @__PURE__ */ React.createElement(View, { className: bodyClass, style: customStyle, onClick: handleClick }, /* @__PURE__ */ React.createElement(View, { className: "toast-body-content" }, realImg ? /* @__PURE__ */ React.createElement(View, { className: "toast-body-content__img" }, /* @__PURE__ */ React.createElement(
    Image,
    {
      className: "toast-body-content__img-item",
      src: realImg,
      mode: "scaleToFill"
    }
  )) : null, isRenderIcon && /* @__PURE__ */ React.createElement(View, { className: "toast-body-content__icon" }, /* @__PURE__ */ React.createElement(Text, { className: iconClass })), text && /* @__PURE__ */ React.createElement(View, { className: "toast-body-content__info" }, /* @__PURE__ */ React.createElement(Text, null, text))))) : null;
}
AtToast.propTypes = {
  text: PropTypes.string,
  icon: PropTypes.string,
  hasMask: PropTypes.bool,
  image: PropTypes.string,
  isOpened: PropTypes.bool,
  duration: PropTypes.number,
  status: PropTypes.oneOf(["", "error", "loading", "success"]),
  onClick: PropTypes.func,
  onClose: PropTypes.func
};
var toast_default = AtToast;
export {
  toast_default as default
};
//# sourceMappingURL=index.js.map