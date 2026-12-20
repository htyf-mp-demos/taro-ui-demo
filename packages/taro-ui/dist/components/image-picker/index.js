import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { Image, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { noop, uuid } from "../../common/utils";
const generateMatrix = (files, col, showAddBtn) => {
  const matrix = [];
  const length = showAddBtn ? files.length + 1 : files.length;
  const row = Math.ceil(length / col);
  for (let i = 0; i < row; i++) {
    if (i === row - 1) {
      const lastArr = files.slice(i * col);
      if (lastArr.length < col) {
        if (showAddBtn) {
          lastArr.push({ type: "btn", uuid: uuid() });
        }
        for (let j = lastArr.length; j < col; j++) {
          lastArr.push({ type: "blank", uuid: uuid() });
        }
      }
      matrix.push(lastArr);
    } else {
      matrix.push(files.slice(i * col, (i + 1) * col));
    }
  }
  return matrix;
};
function AtImagePicker({
  className = "",
  customStyle = "",
  files = [],
  mode = "aspectFill",
  showAddBtn = true,
  multiple = false,
  length = 4,
  count,
  sizeType,
  sourceType,
  onChange = noop,
  onImageClick,
  onFail,
  children
}) {
  const ENV = Taro.getEnv();
  const chooseFile = () => {
    const filePathName = ENV === Taro.ENV_TYPE.ALIPAY ? "apFilePaths" : "tempFiles";
    const params = {};
    if (multiple) {
      params.count = 99;
    }
    if (count) {
      params.count = count;
    }
    if (sizeType) {
      params.sizeType = sizeType;
    }
    if (sourceType) {
      params.sourceType = sourceType;
    }
    Taro.chooseImage(params).then((res) => {
      const targetFiles = res.tempFilePaths.map((path, i) => ({
        url: path,
        file: res[filePathName][i]
      }));
      const newFiles = files.concat(targetFiles);
      onChange(newFiles, "add");
    }).catch((err) => {
      onFail == null ? void 0 : onFail(err);
    });
  };
  const handleImageClick = (idx) => {
    onImageClick && onImageClick(idx, files[idx]);
  };
  const handleRemoveImg = (idx, event) => {
    event.stopPropagation();
    event.preventDefault();
    if (ENV === Taro.ENV_TYPE.WEB) {
      window.URL.revokeObjectURL(files[idx].url);
    }
    const newFiles = files.filter((_, i) => i !== idx);
    onChange(newFiles, "remove", idx);
  };
  const rowLength = length <= 0 ? 1 : length;
  const matrix = generateMatrix(files, rowLength, showAddBtn);
  const rootCls = classNames("at-image-picker", className);
  return /* @__PURE__ */ React.createElement(View, { className: rootCls, style: customStyle }, matrix.map((row, i) => /* @__PURE__ */ React.createElement(View, { className: "at-image-picker__flex-box", key: i + 1 }, row.map(
    (item, j) => item.url ? /* @__PURE__ */ React.createElement(View, { className: "at-image-picker__flex-item", key: i * length + j }, /* @__PURE__ */ React.createElement(View, { className: "at-image-picker__item" }, /* @__PURE__ */ React.createElement(
      View,
      {
        className: "at-image-picker__remove-btn",
        onClick: (event) => handleRemoveImg(i * length + j, event)
      }
    ), /* @__PURE__ */ React.createElement(
      Image,
      {
        className: "at-image-picker__preview-img",
        mode,
        src: item.url,
        onClick: () => handleImageClick(i * length + j)
      }
    ))) : /* @__PURE__ */ React.createElement(
      View,
      {
        className: "at-image-picker__flex-item",
        key: `empty_${i * length}${j}`
      },
      item.type === "btn" && /* @__PURE__ */ React.createElement(View, { onClick: chooseFile }, children || /* @__PURE__ */ React.createElement(View, { className: "at-image-picker__item at-image-picker__choose-btn" }, /* @__PURE__ */ React.createElement(View, { className: "add-bar" }), /* @__PURE__ */ React.createElement(View, { className: "add-bar" })))
    )
  ))));
}
AtImagePicker.propTypes = {
  className: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  customStyle: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  files: PropTypes.array,
  mode: PropTypes.oneOf([
    "scaleToFill",
    "aspectFit",
    "aspectFill",
    "widthFix",
    "top",
    "bottom",
    "center",
    "left",
    "right",
    "top left",
    "top right",
    "bottom left",
    "bottom right"
  ]),
  showAddBtn: PropTypes.bool,
  multiple: PropTypes.bool,
  length: PropTypes.number,
  onChange: PropTypes.func,
  onImageClick: PropTypes.func,
  onFail: PropTypes.func,
  count: PropTypes.number,
  sizeType: PropTypes.array,
  sourceType: PropTypes.array
};
var image_picker_default = AtImagePicker;
export {
  image_picker_default as default
};
//# sourceMappingURL=index.js.map