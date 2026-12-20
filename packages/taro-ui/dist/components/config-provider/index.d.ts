import React from 'react';
import { PartialLocale } from '../../locale/types';
export interface ConfigProviderProps {
    locale?: PartialLocale;
    children?: React.ReactNode;
}
export default function ConfigProvider({ locale, children }: ConfigProviderProps): JSX.Element;
