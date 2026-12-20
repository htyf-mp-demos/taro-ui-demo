import { createContext, useContext } from "react";
import { defaultLocale } from "../../locale";
const ConfigContext = createContext({
  locale: defaultLocale
});
function useConfig() {
  return useContext(ConfigContext);
}
export {
  ConfigContext,
  useConfig
};
//# sourceMappingURL=context.js.map