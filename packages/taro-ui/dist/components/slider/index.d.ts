import PropTypes from 'prop-types';
import { AtSliderProps } from '../../../types/slider';
declare function AtSlider({ customStyle, className, min, max, step, value, disabled, activeColor, backgroundColor, blockSize, blockColor, showValue, onChange, onChanging }: AtSliderProps): JSX.Element;
declare namespace AtSlider {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        min: PropTypes.Requireable<number>;
        max: PropTypes.Requireable<number>;
        step: PropTypes.Requireable<number>;
        value: PropTypes.Requireable<number>;
        disabled: PropTypes.Requireable<boolean>;
        activeColor: PropTypes.Requireable<string>;
        backgroundColor: PropTypes.Requireable<string>;
        blockSize: PropTypes.Requireable<number>;
        blockColor: PropTypes.Requireable<string>;
        showValue: PropTypes.Requireable<boolean>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onChanging: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtSlider;
