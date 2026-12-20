import merge from "lodash/merge";
import React, { useMemo } from "react";
import { defaultLocale } from "../../locale";
import { ConfigContext } from "./context";
function ConfigProvider({
  locale,
  children
}) {
  const mergedLocale = useMemo(() => merge({}, defaultLocale, locale), [locale]);
  return /* @__PURE__ */ React.createElement(ConfigContext.Provider, { value: { locale: mergedLocale } }, children);
}
export {
  ConfigProvider as default
};
//# sourceMappingURL=index.js.map