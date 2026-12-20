import PropTypes from 'prop-types';
import { AtTextareaProps } from '../../../types/textarea';
declare function AtTextarea({ customStyle, className, cursorSpacing, maxLength, placeholder, disabled, autoFocus, focus, showConfirmBar, selectionStart, selectionEnd, count, fixed, height, textOverflowForbidden, value, placeholderStyle, placeholderClass, onChange, onFocus, onBlur, onConfirm, onLinechange }: AtTextareaProps): JSX.Element;
declare namespace AtTextarea {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        value: PropTypes.Requireable<string>;
        cursorSpacing: PropTypes.Requireable<number>;
        maxLength: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        placeholderClass: PropTypes.Requireable<string>;
        placeholderStyle: PropTypes.Requireable<string>;
        placeholder: PropTypes.Requireable<string>;
        disabled: PropTypes.Requireable<boolean>;
        autoFocus: PropTypes.Requireable<boolean>;
        focus: PropTypes.Requireable<boolean>;
        showConfirmBar: PropTypes.Requireable<boolean>;
        selectionStart: PropTypes.Requireable<number>;
        selectionEnd: PropTypes.Requireable<number>;
        count: PropTypes.Requireable<boolean>;
        textOverflowForbidden: PropTypes.Requireable<boolean>;
        fixed: PropTypes.Requireable<boolean>;
        height: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        onLinechange: PropTypes.Requireable<(...args: any[]) => any>;
        onChange: PropTypes.Validator<(...args: any[]) => any>;
        onFocus: PropTypes.Requireable<(...args: any[]) => any>;
        onBlur: PropTypes.Requireable<(...args: any[]) => any>;
        onConfirm: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtTextarea;
