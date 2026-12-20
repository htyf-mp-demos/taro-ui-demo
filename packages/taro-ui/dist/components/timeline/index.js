import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
function AtTimeline({
  pending = false,
  items = [],
  customStyle = {},
  className,
  onClickItem
}) {
  const rootClassName = ["at-timeline"];
  if (pending) rootClassName.push("at-timeline--pending");
  const rootClassObject = {
    "at-timeline--pending": pending
  };
  const itemElems = items.map((item, index) => {
    const { title = "", color, icon, content = [] } = item;
    const iconClass = classNames({
      "at-icon": true,
      [`at-icon-${icon}`]: icon
    });
    const itemRootClassName = ["at-timeline-item"];
    if (color) itemRootClassName.push(`at-timeline-item--${color}`);
    const dotClass = [];
    if (icon) {
      dotClass.push("at-timeline-item__icon");
    } else {
      dotClass.push("at-timeline-item__dot");
    }
    const handleItemClick = (itemIndex, e) => {
      onClickItem == null ? void 0 : onClickItem(itemIndex, e);
    };
    return /* @__PURE__ */ React.createElement(
      View,
      {
        className: classNames(itemRootClassName),
        key: `at-timeline-item-${index}`,
        onClick: (e) => handleItemClick(index, e)
      },
      /* @__PURE__ */ React.createElement(View, { className: "at-timeline-item__tail" }),
      /* @__PURE__ */ React.createElement(View, { className: classNames(dotClass) }, icon && /* @__PURE__ */ React.createElement(Text, { className: iconClass })),
      /* @__PURE__ */ React.createElement(View, { className: "at-timeline-item__content" }, /* @__PURE__ */ React.createElement(View, { className: "at-timeline-item__content-item" }, title), content.map((sub, subIndex) => /* @__PURE__ */ React.createElement(
        View,
        {
          className: "at-timeline-item__content-item at-timeline-item__content--sub",
          key: subIndex
        },
        sub
      )))
    );
  });
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(rootClassName, rootClassObject, className),
      style: customStyle
    },
    itemElems
  );
}
AtTimeline.propTypes = {
  pending: PropTypes.bool,
  items: PropTypes.arrayOf(PropTypes.object),
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string])
};
export {
  AtTimeline as default
};
//# sourceMappingURL=index.js.map