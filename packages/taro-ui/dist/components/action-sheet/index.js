import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";
import { View } from "@tarojs/components";
import AtActionSheetBody from "./body/index";
import AtActionSheetFooter from "./footer/index";
import AtActionSheetHeader from "./header/index";
function AtActionSheet({
  title = "",
  cancelText = "",
  isOpened = false,
  className,
  children,
  onClose,
  onCancel
}) {
  const [_isOpened, setIsOpened] = useState(isOpened);
  const prevIsOpenedPropRef = useRef(isOpened);
  const handleClose = () => {
    if (typeof onClose === "function") {
      onClose();
    }
  };
  useEffect(() => {
    if (prevIsOpenedPropRef.current !== isOpened) {
      setIsOpened((prev) => {
        if (isOpened !== prev) {
          if (!isOpened) {
            handleClose();
          }
          return isOpened;
        }
        return prev;
      });
      prevIsOpenedPropRef.current = isOpened;
    }
  }, [isOpened]);
  const close = () => {
    setIsOpened(false);
    handleClose();
  };
  const handleCancel = () => {
    if (typeof onCancel === "function") {
      return onCancel();
    }
    close();
  };
  const handleTouchMove = (e) => {
    e.stopPropagation();
    e.preventDefault();
  };
  const rootClass = classNames(
    "at-action-sheet",
    {
      "at-action-sheet--active": _isOpened
    },
    className
  );
  return /* @__PURE__ */ React.createElement(View, { className: rootClass, onTouchMove: handleTouchMove }, /* @__PURE__ */ React.createElement(View, { onClick: close, className: "at-action-sheet__overlay" }), /* @__PURE__ */ React.createElement(View, { className: "at-action-sheet__container" }, title && /* @__PURE__ */ React.createElement(AtActionSheetHeader, null, title), /* @__PURE__ */ React.createElement(AtActionSheetBody, null, children), cancelText && /* @__PURE__ */ React.createElement(AtActionSheetFooter, { onClick: handleCancel }, cancelText)));
}
AtActionSheet.propTypes = {
  title: PropTypes.string,
  onClose: PropTypes.func,
  onCancel: PropTypes.func,
  isOpened: PropTypes.bool.isRequired,
  cancelText: PropTypes.string
};
var action_sheet_default = AtActionSheet;
export {
  action_sheet_default as default
};
//# sourceMappingURL=index.js.map