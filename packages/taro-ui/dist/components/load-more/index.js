import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Text, View } from "@tarojs/components";
import { useComponentLocale } from "../../hooks/useComponentLocale";
import AtActivityIndicator from "../activity-indicator/index";
import AtButton from "../button/index";
function AtLoadMore({
  className = "",
  customStyle = "",
  loadingText,
  moreText,
  status = "more",
  moreBtnStyle = "",
  noMoreTextStyle = "",
  noMoreText,
  onClick
}) {
  const locale = useComponentLocale("LoadMore");
  const resolvedLoadingText = loadingText != null ? loadingText : locale.loadingText;
  const resolvedMoreText = moreText != null ? moreText : locale.moreText;
  const resolvedNoMoreText = noMoreText != null ? noMoreText : locale.noMoreText;
  const handleClick = (event) => {
    onClick && onClick(event);
  };
  let component = null;
  if (status === "loading") {
    component = /* @__PURE__ */ React.createElement(AtActivityIndicator, { mode: "center", content: resolvedLoadingText });
  } else if (status === "more") {
    component = /* @__PURE__ */ React.createElement(View, { className: "at-load-more__cnt" }, /* @__PURE__ */ React.createElement(AtButton, { full: true, onClick: handleClick, customStyle: moreBtnStyle }, resolvedMoreText));
  } else {
    component = /* @__PURE__ */ React.createElement(Text, { className: "at-load-more__tip", style: noMoreTextStyle }, resolvedNoMoreText);
  }
  return /* @__PURE__ */ React.createElement(View, { className: classNames("at-load-more", className), style: customStyle }, component);
}
AtLoadMore.propTypes = {
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  className: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  noMoreTextStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  moreBtnStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  status: PropTypes.oneOf(["more", "loading", "noMore"]),
  loadingText: PropTypes.string,
  moreText: PropTypes.string,
  noMoreText: PropTypes.string,
  onClick: PropTypes.func
};
var load_more_default = AtLoadMore;
export {
  load_more_default as default
};
//# sourceMappingURL=index.js.map