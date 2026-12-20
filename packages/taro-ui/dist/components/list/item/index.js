import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Image, Switch, Text, View } from "@tarojs/components";
import { mergeStyle } from "../../../common/utils";
function AtListItem({
  note = "",
  disabled = false,
  title = "",
  thumb = "",
  isSwitch = false,
  hasBorder = true,
  switchColor = "#6190E8",
  switchIsCheck = false,
  extraText = "",
  extraThumb = "",
  iconInfo = { value: "" },
  arrow,
  icon,
  className,
  onClick,
  onSwitchChange
}) {
  const handleClick = (event) => {
    if (typeof onClick === "function" && !disabled) {
      onClick(event);
    }
  };
  const handleSwitchClick = (e) => {
    e.stopPropagation();
  };
  const handleSwitchChange = (event) => {
    if (typeof onSwitchChange === "function" && !disabled) {
      onSwitchChange(event);
    }
  };
  const rootClass = classNames(
    "at-list__item",
    {
      "at-list__item--thumb": thumb,
      "at-list__item--multiple": note,
      "at-list__item--disabled": disabled,
      "at-list__item--no-border": !hasBorder
    },
    className
  );
  const renderIcon = () => {
    if (icon) {
      return /* @__PURE__ */ React.createElement(View, { className: "item-icon" }, icon);
    } else if (iconInfo == null ? void 0 : iconInfo.value) {
      const iconClass = classNames(
        iconInfo && iconInfo.prefixClass || "at-icon",
        {
          [`${iconInfo && iconInfo.prefixClass || "at-icon"}-${iconInfo && iconInfo.value}`]: iconInfo && iconInfo.value
        },
        iconInfo && iconInfo.className
      );
      return /* @__PURE__ */ React.createElement(View, { className: "at-list__item-icon item-icon" }, /* @__PURE__ */ React.createElement(
        Text,
        {
          className: iconClass,
          style: mergeStyle(
            {
              color: iconInfo.color || "",
              fontSize: `${iconInfo.size || 24}px`
            },
            iconInfo.customStyle || ""
          )
        }
      ));
    } else if (thumb) {
      return /* @__PURE__ */ React.createElement(View, { className: "at-list__item-thumb item-thumb" }, /* @__PURE__ */ React.createElement(Image, { className: "item-thumb__info", mode: "scaleToFill", src: thumb }));
    }
  };
  return /* @__PURE__ */ React.createElement(View, { className: rootClass, onClick: handleClick }, /* @__PURE__ */ React.createElement(View, { className: "at-list__item-container" }, renderIcon(), /* @__PURE__ */ React.createElement(View, { className: "at-list__item-content item-content" }, /* @__PURE__ */ React.createElement(View, { className: "item-content__info" }, /* @__PURE__ */ React.createElement(View, { className: "item-content__info-title" }, title), note && /* @__PURE__ */ React.createElement(View, { className: "item-content__info-note" }, note))), /* @__PURE__ */ React.createElement(View, { className: "at-list__item-extra item-extra" }, extraText && /* @__PURE__ */ React.createElement(View, { className: "item-extra__info" }, extraText), extraThumb && !extraText && /* @__PURE__ */ React.createElement(View, { className: "item-extra__image" }, /* @__PURE__ */ React.createElement(
    Image,
    {
      className: "item-extra__image-info",
      mode: "aspectFit",
      src: extraThumb
    }
  )), isSwitch && !extraThumb && !extraText && /* @__PURE__ */ React.createElement(View, { className: "item-extra__switch", onClick: handleSwitchClick }, /* @__PURE__ */ React.createElement(
    Switch,
    {
      color: switchColor,
      disabled,
      checked: switchIsCheck,
      onChange: handleSwitchChange
    }
  )), arrow ? /* @__PURE__ */ React.createElement(View, { className: "item-extra__icon" }, /* @__PURE__ */ React.createElement(
    Text,
    {
      className: `at-icon item-extra__icon-arrow at-icon-chevron-${arrow}`
    }
  )) : null)));
}
AtListItem.propTypes = {
  note: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  disabled: PropTypes.bool,
  title: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  thumb: PropTypes.string,
  onClick: PropTypes.func,
  isSwitch: PropTypes.bool,
  hasBorder: PropTypes.bool,
  switchColor: PropTypes.string,
  switchIsCheck: PropTypes.bool,
  extraText: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  extraThumb: PropTypes.string,
  onSwitchChange: PropTypes.func,
  arrow: PropTypes.oneOf(["up", "down", "right"]),
  iconInfo: PropTypes.shape({
    size: PropTypes.number,
    value: PropTypes.string,
    color: PropTypes.string,
    prefixClass: PropTypes.string,
    customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
    className: PropTypes.oneOfType([PropTypes.array, PropTypes.string])
  })
};
var item_default = AtListItem;
export {
  item_default as default
};
//# sourceMappingURL=index.js.map