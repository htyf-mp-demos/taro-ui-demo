import { Locale } from '../locale/types';
export declare function useComponentLocale<K extends keyof Locale>(component: K): Locale[K];
