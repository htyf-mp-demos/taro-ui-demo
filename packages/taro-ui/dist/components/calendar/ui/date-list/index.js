import classnames from "classnames";
import React from "react";
import { Text, View } from "@tarojs/components";
import * as constant from "../../common/constant";
const MAP = {
  [constant.TYPE_PRE_MONTH]: "pre",
  [constant.TYPE_NOW_MONTH]: "now",
  [constant.TYPE_NEXT_MONTH]: "next"
};
function AtCalendarList({
  list,
  onClick,
  onLongClick
}) {
  const handleClick = (item) => {
    if (typeof onClick === "function") {
      onClick(item);
    }
  };
  const handleLongClick = (item) => {
    if (typeof onLongClick === "function") {
      onLongClick(item);
    }
  };
  if (!list || list.length === 0) return null;
  return /* @__PURE__ */ React.createElement(View, { className: "at-calendar__list flex" }, list.map((item) => /* @__PURE__ */ React.createElement(
    View,
    {
      key: `list-item-${item.value}`,
      onClick: () => handleClick(item),
      onLongPress: () => handleLongClick(item),
      className: classnames("flex__item", `flex__item--${MAP[item.type]}`, {
        "flex__item--today": item.isToday,
        "flex__item--active": item.isActive,
        "flex__item--selected": item.isSelected,
        "flex__item--selected-head": item.isSelectedHead,
        "flex__item--selected-tail": item.isSelectedTail,
        "flex__item--blur": item.isDisabled || item.type === constant.TYPE_PRE_MONTH || item.type === constant.TYPE_NEXT_MONTH
      })
    },
    /* @__PURE__ */ React.createElement(View, { className: "flex__item-container" }, /* @__PURE__ */ React.createElement(View, { className: "container-text" }, item.text)),
    /* @__PURE__ */ React.createElement(View, { className: "flex__item-extra extra" }, item.marks && item.marks.length > 0 ? /* @__PURE__ */ React.createElement(View, { className: "extra-marks" }, item.marks.map((mark, key) => /* @__PURE__ */ React.createElement(Text, { key, className: "mark" }, mark.value))) : null)
  )));
}
var date_list_default = AtCalendarList;
export {
  date_list_default as default
};
//# sourceMappingURL=index.js.map