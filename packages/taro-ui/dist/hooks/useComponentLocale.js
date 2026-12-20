import { useContext } from "react";
import { ConfigContext } from "../components/config-provider/context";
import { defaultLocale } from "../locale";
function useComponentLocale(component) {
  var _a;
  const { locale } = useContext(ConfigContext);
  return (_a = locale == null ? void 0 : locale[component]) != null ? _a : defaultLocale[component];
}
export {
  useComponentLocale
};
//# sourceMappingURL=useComponentLocale.js.map