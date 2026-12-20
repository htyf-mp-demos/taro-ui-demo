var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
import classnames from "classnames";
import dayjs from "dayjs";
import React, { useEffect, useRef, useState } from "react";
import { View } from "@tarojs/components";
import { useComponentLocale } from "../../hooks/useComponentLocale";
import AtCalendarBody from "./body/index";
import AtCalendarController from "./controller/index";
function AtCalendar(props) {
  const calendarLocale = useComponentLocale("Calendar");
  const {
    validDates = [],
    marks = [],
    isSwiper = true,
    hideArrow = false,
    isVertical = false,
    selectedDates = [],
    isMultiSelect = false,
    format = "YYYY-MM-DD",
    currentDate = Date.now(),
    monthFormat,
    minDate,
    maxDate,
    disabledDate,
    className,
    onMonthChange,
    onClickPreMonth,
    onClickNextMonth,
    onDayClick,
    onSelectDate,
    onDayLongClick
  } = props;
  const resolvedMonthFormat = monthFormat != null ? monthFormat : calendarLocale.monthFormat;
  const getSelectedDate = (start, end) => {
    const stateValue = {
      start,
      end: start
    };
    if (typeof end !== "undefined") {
      stateValue.end = end;
    }
    return stateValue;
  };
  const getInitializeState = (date, multiSelect) => {
    let end;
    let start;
    let generateDateValue;
    if (!date) {
      const dayjsStart = dayjs();
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      return {
        generateDate: generateDateValue,
        selectedDate: {
          start: ""
        }
      };
    }
    if (multiSelect) {
      const { start: cStart, end: cEnd } = date;
      const dayjsStart = dayjs(cStart);
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      end = cEnd ? dayjs(cEnd).startOf("day").valueOf() : start;
    } else {
      const dayjsStart = dayjs(date);
      start = dayjsStart.startOf("day").valueOf();
      generateDateValue = dayjsStart.startOf("month").valueOf();
      end = start;
    }
    return {
      generateDate: generateDateValue,
      selectedDate: getSelectedDate(start, end)
    };
  };
  const [generateDate, setGenerateDate] = useState(
    () => getInitializeState(currentDate, isMultiSelect).generateDate
  );
  const [selectedDate, setSelectedDate] = useState(
    () => getInitializeState(currentDate, isMultiSelect).selectedDate
  );
  const prevCurrentDateRef = useRef(currentDate);
  const prevIsMultiSelectRef = useRef(isMultiSelect);
  useEffect(() => {
    if (!currentDate || currentDate === prevCurrentDateRef.current) {
      prevCurrentDateRef.current = currentDate;
      prevIsMultiSelectRef.current = isMultiSelect;
      return;
    }
    if (isMultiSelect && prevIsMultiSelectRef.current) {
      const { start, end } = currentDate;
      const { start: preStart, end: preEnd } = prevCurrentDateRef.current;
      if (start === preStart && preEnd === end) {
        prevCurrentDateRef.current = currentDate;
        prevIsMultiSelectRef.current = isMultiSelect;
        return;
      }
    }
    const stateValue = getInitializeState(currentDate, isMultiSelect);
    setGenerateDate(stateValue.generateDate);
    setSelectedDate(stateValue.selectedDate);
    prevCurrentDateRef.current = currentDate;
    prevIsMultiSelectRef.current = isMultiSelect;
  }, [currentDate, isMultiSelect]);
  const triggerChangeDate = (value) => {
    if (typeof onMonthChange !== "function") return;
    onMonthChange(value.format(format));
  };
  const setMonth = (vectorCount) => {
    const _generateDate = dayjs(generateDate).add(vectorCount, "month");
    const nextGenerateDate = _generateDate.valueOf();
    setGenerateDate(nextGenerateDate);
    if (vectorCount && typeof onMonthChange === "function") {
      onMonthChange(_generateDate.format(format));
    }
  };
  const handleClickPreMonth = (isMinMonth) => {
    if (isMinMonth === true) {
      return;
    }
    setMonth(-1);
    if (typeof onClickPreMonth === "function") {
      onClickPreMonth();
    }
  };
  const handleClickNextMonth = (isMaxMonth) => {
    if (isMaxMonth === true) {
      return;
    }
    setMonth(1);
    if (typeof onClickNextMonth === "function") {
      onClickNextMonth();
    }
  };
  const handleSelectDate = (e) => {
    const { value } = e.detail;
    const _generateDate = dayjs(value);
    const _generateDateValue = _generateDate.valueOf();
    if (generateDate === _generateDateValue) return;
    triggerChangeDate(_generateDate);
    setGenerateDate(_generateDateValue);
  };
  const notifySelectedDate = (selectDate) => {
    if (typeof onSelectDate === "function") {
      const info = {
        start: dayjs(selectDate.start).format(format)
      };
      if (selectDate.end) {
        info.end = dayjs(selectDate.end).format(format);
      }
      onSelectDate({
        value: info
      });
    }
  };
  const getSingleSelectdState = (value, currentGenerateDate) => {
    const stateValue = {
      selectedDate: getSelectedDate(value.valueOf())
    };
    const dayjsGenerateDate = value.startOf("month");
    const generateDateValue = dayjsGenerateDate.valueOf();
    if (generateDateValue !== currentGenerateDate) {
      triggerChangeDate(dayjsGenerateDate);
      stateValue.generateDate = generateDateValue;
    }
    return stateValue;
  };
  const isDateDisabled = (date) => {
    const day = date.startOf("day");
    if (minDate && day.isBefore(dayjs(minDate).startOf("day"))) return true;
    if (maxDate && day.isAfter(dayjs(maxDate).startOf("day"))) return true;
    if (validDates && validDates.length > 0) {
      const included = validDates.some(
        (d) => dayjs(d.value).startOf("day").isSame(day)
      );
      if (!included) return true;
    }
    if (typeof disabledDate === "function" && disabledDate(day)) return true;
    return false;
  };
  const rangeHasDisabledDate = (startUnix, endUnix) => {
    let cursor = dayjs(Math.min(startUnix, endUnix)).startOf("day");
    const end = dayjs(Math.max(startUnix, endUnix)).startOf("day");
    while (cursor.isBefore(end) || cursor.isSame(end)) {
      if (isDateDisabled(cursor)) return true;
      cursor = cursor.add(1, "day");
    }
    return false;
  };
  const getMultiSelectedState = (value, currentSelectedDate) => {
    const { end, start } = currentSelectedDate;
    const valueUnix = value.valueOf();
    const state = {
      selectedDate: currentSelectedDate
    };
    if (end) {
      state.selectedDate = getSelectedDate(valueUnix, 0);
    } else {
      const nextStart = Math.min(valueUnix, +start);
      const nextEnd = Math.max(valueUnix, +start);
      if (rangeHasDisabledDate(nextStart, nextEnd)) {
        state.selectedDate = getSelectedDate(valueUnix, 0);
      } else {
        state.selectedDate = __spreadProps(__spreadValues({}, currentSelectedDate), {
          end: nextEnd,
          start: nextStart
        });
      }
    }
    return state;
  };
  const handleDayClick = (item) => {
    const { isDisabled, value } = item;
    if (isDisabled) return;
    const dayjsDate = dayjs(value);
    let stateValue = {};
    if (isMultiSelect) {
      stateValue = getMultiSelectedState(dayjsDate, selectedDate);
    } else {
      stateValue = getSingleSelectdState(dayjsDate, generateDate);
    }
    if (stateValue.generateDate != null) {
      setGenerateDate(stateValue.generateDate);
    }
    if (stateValue.selectedDate != null) {
      setSelectedDate(stateValue.selectedDate);
      notifySelectedDate(stateValue.selectedDate);
    }
    if (typeof onDayClick === "function") {
      onDayClick({ value: item.value });
    }
  };
  const handleDayLongClick = (item) => {
    if (typeof onDayLongClick === "function") {
      onDayLongClick({ value: item.value });
    }
  };
  return /* @__PURE__ */ React.createElement(View, { className: classnames("at-calendar", className) }, /* @__PURE__ */ React.createElement(
    AtCalendarController,
    {
      minDate,
      maxDate,
      hideArrow,
      monthFormat: resolvedMonthFormat,
      generateDate,
      onPreMonth: handleClickPreMonth,
      onNextMonth: handleClickNextMonth,
      onSelectDate: handleSelectDate
    }
  ), /* @__PURE__ */ React.createElement(
    AtCalendarBody,
    {
      validDates,
      marks,
      format,
      minDate,
      maxDate,
      disabledDate,
      isSwiper,
      isVertical,
      selectedDate,
      selectedDates,
      generateDate,
      onDayClick: handleDayClick,
      onSwipeMonth: setMonth,
      onLongClick: handleDayLongClick
    }
  ));
}
var calendar_default = AtCalendar;
export {
  calendar_default as default
};
//# sourceMappingURL=index.js.map