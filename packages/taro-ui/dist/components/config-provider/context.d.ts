import { Locale } from '../../locale/types';
export interface ConfigContextValue {
    locale: Locale;
}
export declare const ConfigContext: import("react").Context<ConfigContextValue>;
export declare function useConfig(): ConfigContextValue;
