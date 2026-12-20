import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
import { noop } from "../../common/utils";
function AtSteps({
  customStyle = "",
  className = "",
  current = 0,
  items = [],
  onChange = noop
}) {
  const handleClick = (stepCurrent, event) => {
    onChange(stepCurrent, event);
  };
  return /* @__PURE__ */ React.createElement(View, { className: classNames("at-steps", className), style: customStyle }, !!items && items.map((item, i) => /* @__PURE__ */ React.createElement(
    View,
    {
      key: item.title,
      className: classNames({
        "at-steps__item": true,
        "at-steps__item--active": i === current,
        "at-steps__item--inactive": i !== current
      }),
      onClick: (event) => handleClick(i, event)
    },
    /* @__PURE__ */ React.createElement(View, { className: "at-steps__circular-wrap" }, i !== 0 && /* @__PURE__ */ React.createElement(View, { className: "at-steps__left-line" }), item.status ? /* @__PURE__ */ React.createElement(
      View,
      {
        className: classNames({
          "at-icon": true,
          "at-icon-check-circle": item.status === "success",
          "at-icon-close-circle": item.status === "error",
          "at-steps__single-icon": true,
          "at-steps__single-icon--success": item.status === "success",
          "at-steps__single-icon--error": item.status === "error"
        })
      }
    ) : /* @__PURE__ */ React.createElement(View, { className: "at-steps__circular" }, item.icon ? /* @__PURE__ */ React.createElement(
      Text,
      {
        className: classNames("at-icon", {
          [`at-icon-${item.icon.value}`]: item.icon.value,
          "at-steps__circle-icon": true
        })
      }
    ) : /* @__PURE__ */ React.createElement(Text, { className: "at-steps__num" }, i + 1)), i !== items.length - 1 && /* @__PURE__ */ React.createElement(View, { className: "at-steps__right-line" })),
    /* @__PURE__ */ React.createElement(View, { className: "at-steps__title" }, item.title),
    /* @__PURE__ */ React.createElement(View, { className: "at-steps__desc" }, item.desc)
  )));
}
AtSteps.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  current: PropTypes.number,
  items: PropTypes.array,
  onChange: PropTypes.func
};
export {
  AtSteps as default
};
//# sourceMappingURL=index.js.map