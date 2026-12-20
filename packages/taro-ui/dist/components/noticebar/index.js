import classNames from "classnames";
import PropTypes from "prop-types";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Text, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useComponentLocale } from "../../hooks/useComponentLocale";
function AtNoticebar({
  close = false,
  single = false,
  marquee = false,
  speed = 100,
  moreText,
  showMore = false,
  icon = "",
  customStyle = {},
  className,
  children,
  onClose,
  onGotoMore
}) {
  const locale = useComponentLocale("NoticeBar");
  const resolvedMoreText = moreText != null ? moreText : locale.moreText;
  const [show, setShow] = useState(true);
  const [animElemId] = useState(
    () => `J_${Math.ceil(Math.random() * 1e6).toString(36)}`
  );
  const [animationData, setAnimationData] = useState({
    actions: [{}]
  });
  const [dura, setDura] = useState(0);
  const isWEAPP = Taro.getEnv() === Taro.ENV_TYPE.WEAPP;
  const isALIPAY = Taro.getEnv() === Taro.ENV_TYPE.ALIPAY;
  const isWEB = Taro.getEnv() === Taro.ENV_TYPE.WEB;
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);
  const animElemIdRef = useRef(animElemId);
  const initAnimation = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      if (isWEB) {
        const elem = document.querySelector(`.${animElemIdRef.current}`);
        if (!elem) return;
        const width = elem.getBoundingClientRect().width;
        const animDura = width / +speed;
        setDura(animDura);
      } else if (isWEAPP || isALIPAY) {
        const query = Taro.createSelectorQuery();
        query.select(`.${animElemIdRef.current}`).boundingClientRect().exec((res) => {
          const queryRes = res[0];
          if (!queryRes) return;
          const { width } = queryRes;
          const animDura = width / +speed;
          const animation = Taro.createAnimation({
            duration: animDura * 1e3,
            timingFunction: "linear"
          });
          const resetAnimation = Taro.createAnimation({
            duration: 0,
            timingFunction: "linear"
          });
          const resetOpacityAnimation = Taro.createAnimation({
            duration: 0,
            timingFunction: "linear"
          });
          const animBody = () => {
            resetOpacityAnimation.opacity(0).step();
            setAnimationData(resetOpacityAnimation.export());
            setTimeout(() => {
              resetAnimation.translateX(0).step();
              setAnimationData(resetAnimation.export());
            }, 300);
            setTimeout(() => {
              resetOpacityAnimation.opacity(1).step();
              setAnimationData(resetOpacityAnimation.export());
            }, 600);
            setTimeout(() => {
              animation.translateX(-width).step();
              setAnimationData(animation.export());
            }, 900);
          };
          animBody();
          intervalRef.current = setInterval(animBody, animDura * 1e3 + 1e3);
        });
      }
    }, 1e3);
  }, [isWEB, isWEAPP, isALIPAY, speed]);
  useEffect(() => {
    if (!marquee) return;
    initAnimation();
  }, [marquee, initAnimation]);
  useEffect(() => {
    if (!timeoutRef.current) {
      intervalRef.current && clearInterval(intervalRef.current);
      initAnimation();
    }
  }, [
    children,
    single,
    marquee,
    speed,
    icon,
    close,
    showMore,
    resolvedMoreText,
    className,
    customStyle,
    initAnimation
  ]);
  const handleClose = (event) => {
    setShow(false);
    onClose && onClose(event);
  };
  const handleGotoMore = (event) => {
    onGotoMore && onGotoMore(event);
  };
  let resolvedShowMore = showMore;
  if (!single) resolvedShowMore = false;
  const style = {};
  const innerClassName = ["at-noticebar__content-inner"];
  let resolvedClose = close;
  if (marquee) {
    resolvedClose = false;
    innerClassName.push(animElemId);
    style["animation-delay"] = "3s";
    if (dura > 0) {
      style["animation-duration"] = `${dura}s`;
      style["animation-delay"] = "1s";
    }
  }
  const classObject = {
    "at-noticebar--marquee": marquee,
    "at-noticebar--weapp": marquee && (isWEAPP || isALIPAY),
    "at-noticebar--single": !marquee && single
  };
  const iconClass = ["at-icon"];
  if (icon) iconClass.push(`at-icon-${icon}`);
  return show && /* @__PURE__ */ React.createElement(
    View,
    {
      className: classNames("at-noticebar", classObject, className),
      style: customStyle
    },
    resolvedClose && /* @__PURE__ */ React.createElement(View, { className: "at-noticebar__close", onClick: handleClose }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-close" })),
    /* @__PURE__ */ React.createElement(View, { className: "at-noticebar__content" }, icon && /* @__PURE__ */ React.createElement(View, { className: "at-noticebar__content-icon" }, /* @__PURE__ */ React.createElement(Text, { className: classNames(iconClass, iconClass) })), /* @__PURE__ */ React.createElement(View, { className: "at-noticebar__content-text" }, /* @__PURE__ */ React.createElement(
      View,
      {
        id: animElemId,
        animation: animationData,
        className: classNames(innerClassName),
        style
      },
      children
    ))),
    resolvedShowMore && /* @__PURE__ */ React.createElement(View, { className: "at-noticebar__more", onClick: handleGotoMore }, /* @__PURE__ */ React.createElement(Text, { className: "text" }, resolvedMoreText), /* @__PURE__ */ React.createElement(View, { className: "at-noticebar__more-icon" }, /* @__PURE__ */ React.createElement(Text, { className: "at-icon at-icon-chevron-right" })))
  );
}
AtNoticebar.propTypes = {
  close: PropTypes.bool,
  single: PropTypes.bool,
  marquee: PropTypes.bool,
  speed: PropTypes.number,
  moreText: PropTypes.string,
  showMore: PropTypes.bool,
  icon: PropTypes.string,
  customStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  onClose: PropTypes.func,
  onGotoMore: PropTypes.func
};
var noticebar_default = AtNoticebar;
export {
  noticebar_default as default
};
//# sourceMappingURL=index.js.map