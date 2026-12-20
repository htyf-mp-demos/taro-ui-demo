import classnames from "classnames";
import dayjs from "dayjs";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperItem, View } from "@tarojs/components";
import { delayQuerySelector } from "../../../common/utils";
import generateCalendarGroup from "../common/helper";
import AtCalendarDateList from "../ui/date-list/index";
import AtCalendarDayList from "../ui/day-list/index";
const ANIMTE_DURATION = 300;
function AtCalendarBody({
  marks = [],
  selectedDate = {
    end: Date.now(),
    start: Date.now()
  },
  format = "YYYY-MM-DD",
  generateDate = Date.now(),
  validDates,
  minDate,
  maxDate,
  disabledDate,
  selectedDates,
  isSwiper,
  isVertical,
  onDayClick,
  onLongClick,
  onSwipeMonth
}) {
  const changeCountRef = useRef(0);
  const currentSwiperIndexRef = useRef(1);
  const startXRef = useRef(0);
  const swipeStartPointRef = useRef(0);
  const isPreMonthRef = useRef(false);
  const maxWidthRef = useRef(0);
  const isTouchingRef = useRef(false);
  const generateFuncRef = useRef(
    generateCalendarGroup({
      validDates,
      format,
      minDate,
      maxDate,
      disabledDate,
      marks,
      selectedDates
    })
  );
  const getGroups = (genDate, selDate) => {
    const dayjsDate = dayjs(genDate);
    const arr = [];
    const preList = generateFuncRef.current(
      dayjsDate.subtract(1, "month").valueOf(),
      selDate
    );
    const nowList = generateFuncRef.current(
      genDate,
      selDate,
      true
    );
    const nextList = generateFuncRef.current(
      dayjsDate.add(1, "month").valueOf(),
      selDate
    );
    const preListIndex = currentSwiperIndexRef.current === 0 ? 2 : currentSwiperIndexRef.current - 1;
    const nextListIndex = currentSwiperIndexRef.current === 2 ? 0 : currentSwiperIndexRef.current + 1;
    arr[preListIndex] = preList;
    arr[nextListIndex] = nextList;
    arr[currentSwiperIndexRef.current] = nowList;
    return arr;
  };
  const [listGroup, setListGroup] = useState(
    () => getGroups(generateDate, selectedDate)
  );
  const [offsetSize, setOffsetSize] = useState(0);
  const [isAnimate, setIsAnimate] = useState(false);
  useEffect(() => {
    delayQuerySelector(".at-calendar-slider__main").then((res) => {
      maxWidthRef.current = res[0].width;
    });
  }, []);
  const isMountedRef = useRef(false);
  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return;
    }
    generateFuncRef.current = generateCalendarGroup({
      validDates,
      format,
      minDate,
      maxDate,
      disabledDate,
      marks,
      selectedDates
    });
    const nextListGroup = getGroups(generateDate, selectedDate);
    setOffsetSize(0);
    setListGroup(nextListGroup);
  }, [
    validDates,
    marks,
    format,
    minDate,
    maxDate,
    disabledDate,
    generateDate,
    selectedDate,
    selectedDates
  ]);
  const handleTouchStart = (e) => {
    if (!isSwiper) {
      return;
    }
    isTouchingRef.current = true;
    startXRef.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    if (!isSwiper) {
      return;
    }
    if (!isTouchingRef.current) return;
    const { clientX } = e.touches[0];
    const nextOffsetSize = clientX - startXRef.current;
    setOffsetSize(nextOffsetSize);
  };
  const animateMoveSlide = (offset, callback) => {
    setIsAnimate(true);
    Promise.resolve().then(() => {
      setOffsetSize(offset);
      setTimeout(() => {
        setIsAnimate(false);
        callback == null ? void 0 : callback();
      }, ANIMTE_DURATION);
    });
  };
  const handleTouchEnd = () => {
    if (!isSwiper) {
      return;
    }
    isTouchingRef.current = false;
    const isRight = offsetSize > 0;
    const breakpoint = maxWidthRef.current / 2;
    const absOffsetSize = Math.abs(offsetSize);
    if (absOffsetSize > breakpoint) {
      const res = isRight ? maxWidthRef.current : -maxWidthRef.current;
      animateMoveSlide(res, () => {
        onSwipeMonth(isRight ? -1 : 1);
      });
      return;
    }
    animateMoveSlide(0);
  };
  const handleChange = (e) => {
    const { current, source } = e.detail;
    if (source === "touch") {
      currentSwiperIndexRef.current = current;
      changeCountRef.current += 1;
    }
  };
  const handleAnimateFinish = () => {
    if (changeCountRef.current > 0) {
      onSwipeMonth(
        isPreMonthRef.current ? -changeCountRef.current : changeCountRef.current
      );
      changeCountRef.current = 0;
    }
  };
  const handleSwipeTouchStart = (e) => {
    const { clientY, clientX } = e.changedTouches[0];
    swipeStartPointRef.current = isVertical ? clientY : clientX;
  };
  const handleSwipeTouchEnd = (e) => {
    const { clientY, clientX } = e.changedTouches[0];
    isPreMonthRef.current = isVertical ? clientY - swipeStartPointRef.current > 0 : clientX - swipeStartPointRef.current > 0;
  };
  if (!isSwiper) {
    return /* @__PURE__ */ React.createElement(
      View,
      {
        className: classnames(
          "main",
          "at-calendar-slider__main",
          `at-calendar-slider__main--${process.env.TARO_ENV}`
        )
      },
      /* @__PURE__ */ React.createElement(AtCalendarDayList, null),
      /* @__PURE__ */ React.createElement(View, { className: "main__body body" }, /* @__PURE__ */ React.createElement(View, { className: "body__slider body__slider--now" }, /* @__PURE__ */ React.createElement(
        AtCalendarDateList,
        {
          list: listGroup[1].list,
          onClick: onDayClick,
          onLongClick
        }
      )))
    );
  }
  if (process.env.TARO_ENV === "h5") {
    return /* @__PURE__ */ React.createElement(
      View,
      {
        className: classnames(
          "main",
          "at-calendar-slider__main",
          `at-calendar-slider__main--${process.env.TARO_ENV}`
        ),
        onTouchEnd: handleTouchEnd,
        onTouchMove: handleTouchMove,
        onTouchStart: handleTouchStart
      },
      /* @__PURE__ */ React.createElement(AtCalendarDayList, null),
      /* @__PURE__ */ React.createElement(
        View,
        {
          className: classnames("main__body  body", {
            "main__body--slider": isSwiper,
            "main__body--animate": isAnimate
          }),
          style: {
            transform: isSwiper ? `translateX(-100%) translate3d(${offsetSize},0,0)` : "",
            WebkitTransform: isSwiper ? `translateX(-100%) translate3d(${offsetSize}px,0,0)` : ""
          }
        },
        /* @__PURE__ */ React.createElement(View, { className: "body__slider body__slider--pre" }, /* @__PURE__ */ React.createElement(AtCalendarDateList, { list: listGroup[0].list })),
        /* @__PURE__ */ React.createElement(View, { className: "body__slider body__slider--now" }, /* @__PURE__ */ React.createElement(
          AtCalendarDateList,
          {
            list: listGroup[1].list,
            onClick: onDayClick,
            onLongClick
          }
        )),
        /* @__PURE__ */ React.createElement(View, { className: "body__slider body__slider--next" }, /* @__PURE__ */ React.createElement(AtCalendarDateList, { list: listGroup[2].list }))
      )
    );
  }
  return /* @__PURE__ */ React.createElement(
    View,
    {
      className: classnames(
        "main",
        "at-calendar-slider__main",
        `at-calendar-slider__main--${process.env.TARO_ENV}`
      )
    },
    /* @__PURE__ */ React.createElement(AtCalendarDayList, null),
    /* @__PURE__ */ React.createElement(
      Swiper,
      {
        circular: true,
        current: 1,
        skipHiddenItemLayout: true,
        className: classnames("main__body"),
        onChange: handleChange,
        vertical: isVertical,
        onAnimationFinish: handleAnimateFinish,
        onTouchEnd: handleSwipeTouchEnd,
        onTouchStart: handleSwipeTouchStart
      },
      listGroup.map((item, key) => /* @__PURE__ */ React.createElement(SwiperItem, { key, itemId: key.toString() }, /* @__PURE__ */ React.createElement(
        AtCalendarDateList,
        {
          list: item.list,
          onClick: onDayClick,
          onLongClick
        }
      )))
    )
  );
}
var body_default = AtCalendarBody;
export {
  body_default as default
};
//# sourceMappingURL=index.js.map