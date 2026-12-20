import React from "react";
import { View } from "@tarojs/components";
import { useComponentLocale } from "../../../../hooks/useComponentLocale";
function AtCalendarHeader() {
  const { weekdays } = useComponentLocale("Calendar");
  return /* @__PURE__ */ React.createElement(View, { className: "at-calendar__header header" }, /* @__PURE__ */ React.createElement(View, { className: "header__flex" }, weekdays.map((weekday) => /* @__PURE__ */ React.createElement(View, { key: weekday, className: "header__flex-item" }, weekday))));
}
var day_list_default = AtCalendarHeader;
export {
  day_list_default as default
};
//# sourceMappingURL=index.js.map