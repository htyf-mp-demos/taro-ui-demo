import classNames from "classnames";
import PropTypes from "prop-types";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from "react";
import Taro from "@tarojs/taro";
import { Text, View, MovableArea, MovableView } from "@tarojs/components";
import { uuid, delayGetClientRect } from "../../common/utils";
import AtSwipeActionOptions from "./options/index";
const AtSwipeAction = forwardRef(
  function AtSwipeAction2({
    options = [],
    isOpened = false,
    disabled = false,
    autoClose = false,
    className,
    children,
    onClick,
    onOpened,
    onClosed
  }, ref) {
    const [componentId] = useState(() => uuid());
    const [offsetSize, setOffsetSize] = useState(0);
    const [_isOpened, setIsOpened] = useState(!!isOpened);
    const [eleWidth, setEleWidth] = useState(0);
    const [maxOffsetSize, setMaxOffsetSize] = useState(0);
    const moveXRef = useRef(offsetSize);
    const getMaxOffsetSize = useCallback(async () => {
      const actionOptionsRect = await delayGetClientRect({
        selectorStr: `#swipeActionOptions-${componentId}`
      });
      setMaxOffsetSize(actionOptionsRect[0].width);
    }, [componentId]);
    const getAreaWidth = useCallback(async () => {
      const systemInfo = await Taro.getSystemInfo();
      setEleWidth(systemInfo.windowWidth);
    }, []);
    const _reset = useCallback(
      (opened) => {
        if (opened) {
          if (process.env.TARO_ENV === "jd") {
            setIsOpened(true);
            setOffsetSize(-maxOffsetSize + 0.01);
          } else {
            setIsOpened(true);
            setOffsetSize(-maxOffsetSize);
          }
        } else {
          const currentMoveX = moveXRef.current;
          setIsOpened(false);
          setOffsetSize(currentMoveX);
          setTimeout(() => {
            setOffsetSize(0);
          }, 0);
        }
      },
      [maxOffsetSize]
    );
    useEffect(() => {
      getAreaWidth();
    }, [getAreaWidth]);
    useEffect(() => {
      if (eleWidth > 0) {
        getMaxOffsetSize();
      }
    }, [eleWidth, getMaxOffsetSize]);
    const isOpenedPropRef = useRef(isOpened);
    useEffect(() => {
      if (isOpenedPropRef.current === isOpened) return;
      isOpenedPropRef.current = isOpened;
      if (isOpened !== _isOpened) {
        moveXRef.current = isOpened ? 0 : maxOffsetSize;
        _reset(!!isOpened);
      }
    }, [isOpened, _isOpened, maxOffsetSize, _reset]);
    const handleOpened = (event) => {
      if (typeof onOpened === "function") {
        onOpened(event);
      }
    };
    const handleClosed = (event) => {
      if (typeof onClosed === "function") {
        onClosed(event);
      }
    };
    const handleClick = (item, index, event) => {
      if (typeof onClick === "function") {
        onClick(item, index, event);
      }
      if (autoClose) {
        _reset(false);
        handleClosed(event);
      }
    };
    const onTouchEnd = (e) => {
      if (Math.abs(moveXRef.current) < maxOffsetSize / 2) {
        _reset(false);
        handleClosed(e);
      } else {
        _reset(true);
        handleOpened(e);
      }
    };
    const onChange = (e) => {
      moveXRef.current = e.detail.x;
    };
    const stateRef = useRef({
      componentId,
      offsetSize,
      _isOpened,
      needAnimation: false,
      eleWidth,
      maxOffsetSize
    });
    stateRef.current = {
      componentId,
      offsetSize,
      _isOpened,
      needAnimation: false,
      eleWidth,
      maxOffsetSize
    };
    useImperativeHandle(
      ref,
      () => ({
        get state() {
          return stateRef.current;
        },
        onChange,
        onTouchEnd
      }),
      [onChange, onTouchEnd]
    );
    const rootClass = classNames("at-swipe-action", className);
    return /* @__PURE__ */ React.createElement(
      View,
      {
        id: `swipeAction-${componentId}`,
        className: rootClass,
        style: {
          width: `${eleWidth}px`
        }
      },
      /* @__PURE__ */ React.createElement(
        MovableArea,
        {
          className: "at-swipe-action__area",
          style: {
            width: `${eleWidth}px`
          }
        },
        /* @__PURE__ */ React.createElement(
          MovableView,
          {
            className: "at-swipe-action__content",
            direction: "horizontal",
            damping: 50,
            x: offsetSize,
            onTouchEnd,
            onChange,
            disabled,
            style: {
              width: `${eleWidth + maxOffsetSize}px`
            }
          },
          children,
          Array.isArray(options) && options.length > 0 ? /* @__PURE__ */ React.createElement(
            AtSwipeActionOptions,
            {
              options,
              componentId,
              customStyle: {
                opacity: maxOffsetSize ? 1 : 0
              }
            },
            options.map((item, key) => /* @__PURE__ */ React.createElement(
              View,
              {
                key: `${item.text}-${key}`,
                style: item.style,
                onClick: (e) => handleClick(item, key, e),
                className: classNames(
                  "at-swipe-action__option",
                  item.className
                )
              },
              /* @__PURE__ */ React.createElement(Text, { className: "option__text" }, item.text)
            ))
          ) : null
        )
      )
    );
  }
);
AtSwipeAction.propTypes = {
  isOpened: PropTypes.bool,
  disabled: PropTypes.bool,
  autoClose: PropTypes.bool,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string,
      style: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
      className: PropTypes.oneOfType([
        PropTypes.object,
        PropTypes.string,
        PropTypes.array
      ])
    })
  ),
  onClick: PropTypes.func,
  onOpened: PropTypes.func,
  onClosed: PropTypes.func
};
var swipe_action_default = AtSwipeAction;
export {
  swipe_action_default as default
};
//# sourceMappingURL=index.js.map