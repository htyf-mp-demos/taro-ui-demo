import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";
import { Button, Text, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { handleTouchScroll } from "../../common/utils";
import AtModalAction from "./action/index";
import AtModalContent from "./content/index";
import AtModalHeader from "./header/index";
function AtModal({
  isOpened = false,
  closeOnClickOverlay = true,
  title,
  content,
  cancelText,
  confirmText,
  className,
  children,
  onClose,
  onCancel,
  onConfirm
}) {
  const [_isOpened, setIsOpened] = useState(isOpened);
  const prevIsOpenedPropRef = useRef(isOpened);
  const isWEB = Taro.getEnv() === Taro.ENV_TYPE.WEB;
  useEffect(() => {
    if (prevIsOpenedPropRef.current !== isOpened) {
      handleTouchScroll(isOpened);
      prevIsOpenedPropRef.current = isOpened;
    }
    setIsOpened((prev) => isOpened !== prev ? isOpened : prev);
  }, [isOpened]);
  const handleClose = (event) => {
    if (typeof onClose === "function") {
      onClose(event);
    }
  };
  const handleClickOverlay = () => {
    if (closeOnClickOverlay) {
      setIsOpened(false);
      handleClose();
    }
  };
  const handleCancel = (event) => {
    if (typeof onCancel === "function") {
      onCancel(event);
    }
  };
  const handleConfirm = (event) => {
    if (typeof onConfirm === "function") {
      onConfirm(event);
    }
  };
  const handleTouchMove = (e) => {
    e.stopPropagation();
  };
  const rootClass = classNames(
    "at-modal",
    {
      "at-modal--active": _isOpened
    },
    className
  );
  if (title || content) {
    const isRenderAction = cancelText || confirmText;
    return /* @__PURE__ */ React.createElement(View, { className: rootClass }, /* @__PURE__ */ React.createElement(View, { onClick: handleClickOverlay, className: "at-modal__overlay" }), /* @__PURE__ */ React.createElement(View, { className: "at-modal__container" }, title && /* @__PURE__ */ React.createElement(AtModalHeader, null, /* @__PURE__ */ React.createElement(Text, null, title)), content && /* @__PURE__ */ React.createElement(AtModalContent, null, /* @__PURE__ */ React.createElement(View, { className: "content-simple" }, isWEB ? /* @__PURE__ */ React.createElement(
      Text,
      {
        dangerouslySetInnerHTML: {
          __html: content.replace(/\\n/g, "<br/>")
        }
      }
    ) : /* @__PURE__ */ React.createElement(Text, null, content))), isRenderAction && /* @__PURE__ */ React.createElement(AtModalAction, { isSimple: true }, cancelText && /* @__PURE__ */ React.createElement(Button, { onClick: handleCancel }, cancelText), confirmText && /* @__PURE__ */ React.createElement(Button, { onClick: handleConfirm }, confirmText))));
  }
  return /* @__PURE__ */ React.createElement(View, { onTouchMove: handleTouchMove, className: rootClass }, /* @__PURE__ */ React.createElement(View, { className: "at-modal__overlay", onClick: handleClickOverlay }), /* @__PURE__ */ React.createElement(View, { className: "at-modal__container" }, children));
}
AtModal.propTypes = {
  title: PropTypes.string,
  isOpened: PropTypes.bool,
  onCancel: PropTypes.func,
  onConfirm: PropTypes.func,
  onClose: PropTypes.func,
  content: PropTypes.string,
  closeOnClickOverlay: PropTypes.bool,
  cancelText: PropTypes.string,
  confirmText: PropTypes.string
};
var modal_default = AtModal;
export {
  modal_default as default
};
//# sourceMappingURL=index.js.map