import PropTypes from 'prop-types';
import { AtButtonProps } from '../../../types/button';
declare function AtButton({ size, type, circle, full, loading, disabled, customStyle, className, children, formType, openType, lang, sessionFrom, sendMessageTitle, sendMessagePath, sendMessageImg, showMessageCard, appParameter, onClick, onGetUserInfo, onContact, onGetPhoneNumber, onError, onOpenSetting }: AtButtonProps): JSX.Element;
declare namespace AtButton {
    var propTypes: {
        size: PropTypes.Requireable<string>;
        type: PropTypes.Requireable<string>;
        circle: PropTypes.Requireable<boolean>;
        full: PropTypes.Requireable<boolean>;
        loading: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        formType: PropTypes.Requireable<string>;
        openType: PropTypes.Requireable<string>;
        lang: PropTypes.Requireable<string>;
        sessionFrom: PropTypes.Requireable<string>;
        sendMessageTitle: PropTypes.Requireable<string>;
        sendMessagePath: PropTypes.Requireable<string>;
        sendMessageImg: PropTypes.Requireable<string>;
        showMessageCard: PropTypes.Requireable<boolean>;
        appParameter: PropTypes.Requireable<string>;
        onGetUserInfo: PropTypes.Requireable<(...args: any[]) => any>;
        onContact: PropTypes.Requireable<(...args: any[]) => any>;
        onGetPhoneNumber: PropTypes.Requireable<(...args: any[]) => any>;
        onError: PropTypes.Requireable<(...args: any[]) => any>;
        onOpenSetting: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtButton;
