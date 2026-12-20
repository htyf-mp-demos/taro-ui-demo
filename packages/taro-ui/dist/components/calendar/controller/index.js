import classnames from "classnames";
import dayjs from "dayjs";
import React from "react";
import { Picker, Text, View } from "@tarojs/components";
function AtCalendarController({
  generateDate,
  minDate,
  maxDate,
  monthFormat,
  hideArrow,
  onPreMonth,
  onNextMonth,
  onSelectDate
}) {
  const dayjsDate = dayjs(generateDate);
  const dayjsMinDate = !!minDate && dayjs(minDate);
  const dayjsMaxDate = !!maxDate && dayjs(maxDate);
  const isMinMonth = dayjsMinDate && dayjsMinDate.startOf("month").isSame(dayjsDate);
  const isMaxMonth = dayjsMaxDate && dayjsMaxDate.startOf("month").isSame(dayjsDate);
  const minDateValue = dayjsMinDate ? dayjsMinDate.format("YYYY-MM") : "";
  const maxDateValue = dayjsMaxDate ? dayjsMaxDate.format("YYYY-MM") : "";
  return /* @__PURE__ */ React.createElement(View, { className: "at-calendar__controller controller" }, hideArrow ? null : /* @__PURE__ */ React.createElement(
    View,
    {
      className: classnames("controller__arrow controller__arrow--left", {
        "controller__arrow--disabled": isMinMonth
      }),
      onClick: () => onPreMonth(isMinMonth)
    }
  ), /* @__PURE__ */ React.createElement(
    Picker,
    {
      mode: "date",
      fields: "month",
      end: maxDateValue,
      start: minDateValue,
      onChange: onSelectDate,
      value: dayjsDate.format("YYYY-MM")
    },
    /* @__PURE__ */ React.createElement(Text, { className: "controller__info" }, dayjsDate.format(monthFormat))
  ), hideArrow ? null : /* @__PURE__ */ React.createElement(
    View,
    {
      className: classnames("controller__arrow controller__arrow--right", {
        "controller__arrow--disabled": isMaxMonth
      }),
      onClick: () => onNextMonth(isMaxMonth)
    }
  ));
}
var controller_default = AtCalendarController;
export {
  controller_default as default
};
//# sourceMappingURL=index.js.map