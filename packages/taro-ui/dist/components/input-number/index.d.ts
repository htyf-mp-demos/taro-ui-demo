import PropTypes from 'prop-types';
import { AtInputNumberProps } from '../../../types/input-number';
declare function AtInputNumber({ customStyle, className, disabled, disabledInput, changeOnBlur, type, width, min, max, step, size, value, onChange, onBlur, onErrorInput }: AtInputNumberProps): JSX.Element;
declare namespace AtInputNumber {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        value: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        type: PropTypes.Requireable<string>;
        disabled: PropTypes.Requireable<boolean>;
        width: PropTypes.Requireable<number>;
        min: PropTypes.Requireable<number>;
        max: PropTypes.Requireable<number>;
        step: PropTypes.Requireable<number>;
        size: PropTypes.Requireable<string>;
        disabledInput: PropTypes.Requireable<boolean>;
        changeOnBlur: PropTypes.Requireable<boolean>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onBlur: PropTypes.Requireable<(...args: any[]) => any>;
        onErrorInput: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtInputNumber;
