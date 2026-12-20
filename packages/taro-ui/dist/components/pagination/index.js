import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { Text, View } from "@tarojs/components";
import { useComponentLocale } from "../../hooks/useComponentLocale";
import AtButton from "../button/index";
const MIN_MAXPAGE = 1;
const getMaxPage = (maxPage = 0) => {
  if (maxPage <= 0) return MIN_MAXPAGE;
  return maxPage;
};
const createPickerRange = (max) => {
  const range = new Array(max).fill(0).map((_val, index) => index + 1);
  return range;
};
function AtPagination({
  current = 1,
  total = 0,
  pageSize = 20,
  icon = false,
  customStyle = {},
  className,
  onPageChange
}) {
  const locale = useComponentLocale("Pagination");
  const initialMaxPage = getMaxPage(Math.ceil(total / pageSize));
  const [currentPage, setCurrentPage] = useState(current || 1);
  const [maxPage, setMaxPage] = useState(initialMaxPage);
  const [, setPickerRange] = useState(() => createPickerRange(initialMaxPage));
  useEffect(() => {
    const newMaxPage = getMaxPage(Math.ceil(total / pageSize));
    setMaxPage((prev) => {
      if (newMaxPage !== prev) {
        setPickerRange(createPickerRange(newMaxPage));
        return newMaxPage;
      }
      return prev;
    });
    if (typeof current === "number") {
      setCurrentPage((prev) => current !== prev ? current : prev);
    }
  }, [total, pageSize, current]);
  const onPrev = () => {
    let nextPage = currentPage;
    const originCur = nextPage;
    nextPage -= 1;
    nextPage = Math.max(1, nextPage);
    if (originCur === nextPage) return;
    onPageChange && onPageChange({ type: "prev", current: nextPage });
    setCurrentPage(nextPage);
  };
  const onNext = () => {
    let nextPage = currentPage;
    const originCur = nextPage;
    nextPage += 1;
    nextPage = Math.min(maxPage, nextPage);
    if (originCur === nextPage) return;
    onPageChange && onPageChange({ type: "next", current: nextPage });
    setCurrentPage(nextPage);
  };
  const rootClassName = ["at-pagination"];
  const prevDisabled = maxPage === MIN_MAXPAGE || currentPage === 1;
  const nextDisabled = maxPage === MIN_MAXPAGE || currentPage === maxPage;
  const classObject = {
    "at-pagination--icon": icon
  };
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames(rootClassName, classObject, className),
      style: customStyle
    },
    /* @__PURE__ */ React.createElement(View, { className: "at-pagination__btn-prev" }, icon && /* @__PURE__ */ React.createElement(AtButton, { onClick: onPrev, size: "small", disabled: prevDisabled }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-chevron-left" })), !icon && /* @__PURE__ */ React.createElement(AtButton, { onClick: onPrev, size: "small", disabled: prevDisabled }, locale.prev)),
    /* @__PURE__ */ React.createElement(View, { className: "at-pagination__number" }, /* @__PURE__ */ React.createElement(Text, { className: "at-pagination__number-current" }, currentPage), "/", maxPage),
    /* @__PURE__ */ React.createElement(View, { className: "at-pagination__btn-next" }, icon && /* @__PURE__ */ React.createElement(AtButton, { onClick: onNext, size: "small", disabled: nextDisabled }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-chevron-right" })), !icon && /* @__PURE__ */ React.createElement(AtButton, { onClick: onNext, size: "small", disabled: nextDisabled }, locale.next))
  );
}
AtPagination.propTypes = {
  current: PropTypes.number,
  total: PropTypes.number,
  pageSize: PropTypes.number,
  icon: PropTypes.bool,
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  onPageChange: PropTypes.func
};
var pagination_default = AtPagination;
export {
  pagination_default as default
};
//# sourceMappingURL=index.js.map