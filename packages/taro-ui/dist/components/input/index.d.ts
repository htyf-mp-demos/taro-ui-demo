import PropTypes from 'prop-types';
import { AtInputProps } from '../../../types/input';
declare function AtInput(props: AtInputProps): JSX.Element;
declare namespace AtInput {
    var propTypes: {
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        value: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        name: PropTypes.Requireable<string>;
        placeholder: PropTypes.Requireable<string>;
        placeholderStyle: PropTypes.Requireable<string>;
        placeholderClass: PropTypes.Requireable<string>;
        title: PropTypes.Requireable<string>;
        confirmType: PropTypes.Requireable<string>;
        cursor: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        selectionStart: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        selectionEnd: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        adjustPosition: PropTypes.Requireable<boolean>;
        cursorSpacing: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        maxlength: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        maxLength: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        type: PropTypes.Requireable<string>;
        disabled: PropTypes.Requireable<boolean>;
        border: PropTypes.Requireable<boolean>;
        editable: PropTypes.Requireable<boolean>;
        error: PropTypes.Requireable<boolean>;
        clear: PropTypes.Requireable<boolean>;
        autoFocus: PropTypes.Requireable<boolean>;
        focus: PropTypes.Requireable<boolean>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onFocus: PropTypes.Requireable<(...args: any[]) => any>;
        onBlur: PropTypes.Requireable<(...args: any[]) => any>;
        onConfirm: PropTypes.Requireable<(...args: any[]) => any>;
        onErrorClick: PropTypes.Requireable<(...args: any[]) => any>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        required: PropTypes.Requireable<boolean>;
    };
}
export default AtInput;
