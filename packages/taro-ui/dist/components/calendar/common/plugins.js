import dayjs from "dayjs";
import _isEmpty from "lodash/isEmpty";
function handleActive(args, item) {
  const { selectedDate } = args;
  const { _value } = item;
  const { start, end } = selectedDate;
  const dayjsEnd = dayjs(end);
  const dayjsStart = start ? dayjs(start) : dayjsEnd;
  item.isSelected = (_value == null ? void 0 : _value.isSame(dayjsEnd)) || (_value == null ? void 0 : _value.isSame(dayjsStart)) || (_value == null ? void 0 : _value.isAfter(dayjsStart)) && (_value == null ? void 0 : _value.isBefore(dayjsEnd));
  item.isSelectedHead = _value == null ? void 0 : _value.isSame(dayjsStart);
  item.isSelectedTail = _value == null ? void 0 : _value.isSame(dayjsEnd);
  item.isToday = (_value == null ? void 0 : _value.diff(dayjs(Date.now()).startOf("day"), "day")) === 0;
  return item;
}
function handleMarks(args, item) {
  const { options } = args;
  const { _value } = item;
  const { marks } = options;
  const markList = marks.filter(
    (mark) => _value ? dayjs(mark.value).startOf("day").isSame(_value) : false
  );
  item.marks = markList.slice(0, 1);
  return item;
}
function handleDisabled(args, item) {
  const { options } = args;
  const { _value } = item;
  const { minDate, maxDate, disabledDate } = options;
  const dayjsMinDate = dayjs(minDate);
  const dayjsMaxDate = dayjs(maxDate);
  item.isDisabled = !!(minDate && (_value == null ? void 0 : _value.isBefore(dayjsMinDate.startOf("day")))) || !!(maxDate && (_value == null ? void 0 : _value.isAfter(dayjsMaxDate.startOf("day"))));
  if (!item.isDisabled && typeof disabledDate === "function" && _value) {
    item.isDisabled = !!disabledDate(_value);
  }
  return item;
}
function handleValid(args, item) {
  const { options } = args;
  const { _value } = item;
  const { validDates } = options;
  if (!_isEmpty(validDates)) {
    const isInclude = validDates.some(
      (date) => _value ? dayjs(date.value).startOf("day").isSame(_value) : false
    );
    item.isDisabled = !isInclude;
  }
  delete item._value;
  return item;
}
var plugins_default = [handleActive, handleMarks, handleDisabled, handleValid];
export {
  plugins_default as default,
  handleActive,
  handleDisabled,
  handleMarks,
  handleValid
};
//# sourceMappingURL=plugins.js.map