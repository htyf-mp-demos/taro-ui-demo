import PropTypes from 'prop-types';
import { AtSearchBarProps } from '../../../types/search-bar';
declare function AtSearchBar({ value, placeholder, maxLength, fixed, focus, disabled, showActionButton, actionName, inputType, className, customStyle, enableNative, onChange, onFocus, onBlur, onConfirm, onActionClick, onClear }: AtSearchBarProps): JSX.Element;
declare namespace AtSearchBar {
    var propTypes: {
        value: PropTypes.Requireable<string>;
        placeholder: PropTypes.Requireable<string>;
        maxLength: PropTypes.Requireable<number>;
        fixed: PropTypes.Requireable<boolean>;
        focus: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        showActionButton: PropTypes.Requireable<boolean>;
        actionName: PropTypes.Requireable<string>;
        inputType: PropTypes.Requireable<string>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onFocus: PropTypes.Requireable<(...args: any[]) => any>;
        onBlur: PropTypes.Requireable<(...args: any[]) => any>;
        onConfirm: PropTypes.Requireable<(...args: any[]) => any>;
        onActionClick: PropTypes.Requireable<(...args: any[]) => any>;
        onClear: PropTypes.Requireable<(...args: any[]) => any>;
        enableNative: PropTypes.Requireable<boolean>;
    };
}
export default AtSearchBar;
