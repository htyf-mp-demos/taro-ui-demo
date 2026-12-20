import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Image, Text, View } from "@tarojs/components";
import { mergeStyle } from "../../common/utils";
import AtBadge from "../badge/index";
function AtTabBar({
  customStyle = "",
  className = "",
  fixed = false,
  backgroundColor,
  tabList = [],
  current = 0,
  color,
  iconSize,
  fontSize,
  selectedColor,
  onClick
}) {
  const handleClick = (index, event) => {
    onClick && onClick(index, event);
  };
  const defaultStyle = {
    color: color || ""
  };
  const selectedStyle = {
    color: selectedColor || ""
  };
  const titleStyle = {
    fontSize: fontSize ? `${fontSize}px` : ""
  };
  const rootStyle = {
    backgroundColor: backgroundColor || ""
  };
  const imgStyle = {
    width: `${iconSize}px`,
    height: `${iconSize}px`
  };
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(
        {
          "at-tab-bar": true,
          "at-tab-bar--fixed": fixed
        },
        className
      ),
      style: mergeStyle(rootStyle, customStyle)
    },
    tabList.map((item, i) => /* @__PURE__ */ React.createElement(
      View,
      {
        className: classNames("at-tab-bar__item", {
          "at-tab-bar__item--active": current === i
        }),
        style: current === i ? selectedStyle : defaultStyle,
        key: i,
        onClick: (event) => handleClick(i, event)
      },
      item.iconType ? /* @__PURE__ */ React.createElement(
        AtBadge,
        {
          dot: !!item.dot,
          value: item.text,
          maxValue: Number(item.max)
        },
        /* @__PURE__ */ React.createElement(View, { className: "at-tab-bar__icon" }, /* @__PURE__ */ React.createElement(
          Text,
          {
            className: classNames(
              `${item.iconPrefixClass || "at-icon"}`,
              {
                [`${item.iconPrefixClass || "at-icon"}-${item.selectedIconType}`]: current === i && item.selectedIconType,
                [`${item.iconPrefixClass || "at-icon"}-${item.iconType}`]: !(current === i && item.selectedIconType)
              }
            ),
            style: {
              color: current === i ? selectedColor : color,
              fontSize: iconSize ? `${iconSize}px` : ""
            }
          }
        ))
      ) : null,
      item.image ? /* @__PURE__ */ React.createElement(
        AtBadge,
        {
          dot: !!item.dot,
          value: item.text,
          maxValue: Number(item.max)
        },
        /* @__PURE__ */ React.createElement(View, { className: "at-tab-bar__icon" }, /* @__PURE__ */ React.createElement(
          Image,
          {
            className: classNames("at-tab-bar__inner-img", {
              "at-tab-bar__inner-img--inactive": current !== i
            }),
            mode: "widthFix",
            src: item.selectedImage || item.image,
            style: imgStyle
          }
        ), /* @__PURE__ */ React.createElement(
          Image,
          {
            className: classNames("at-tab-bar__inner-img", {
              "at-tab-bar__inner-img--inactive": current === i
            }),
            mode: "widthFix",
            src: item.image,
            style: imgStyle
          }
        ))
      ) : null,
      /* @__PURE__ */ React.createElement(View, null, /* @__PURE__ */ React.createElement(
        AtBadge,
        {
          dot: item.iconType || item.image ? false : !!item.dot,
          value: item.iconType || item.image ? "" : item.text,
          maxValue: item.iconType || item.image ? 0 : Number(item.max)
        },
        /* @__PURE__ */ React.createElement(View, { className: "at-tab-bar__title", style: titleStyle }, item.title)
      ))
    ))
  );
}
AtTabBar.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  fixed: PropTypes.bool,
  backgroundColor: PropTypes.string,
  current: PropTypes.number,
  iconSize: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  fontSize: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  color: PropTypes.string,
  selectedColor: PropTypes.string,
  tabList: PropTypes.array,
  onClick: PropTypes.func
};
var tab_bar_default = AtTabBar;
export {
  tab_bar_default as default
};
//# sourceMappingURL=index.js.map