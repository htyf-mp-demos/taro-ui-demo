import PropTypes from 'prop-types';
import { AtRangeProps } from '../../../types/range';
declare function AtRange({ customStyle, className, sliderStyle, railStyle, trackStyle, value, min, max, disabled, blockSize, onChange, onAfterChange }: AtRangeProps): JSX.Element;
declare namespace AtRange {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        sliderStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        railStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        trackStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        value: PropTypes.Requireable<any[]>;
        min: PropTypes.Requireable<number>;
        max: PropTypes.Requireable<number>;
        disabled: PropTypes.Requireable<boolean>;
        blockSize: PropTypes.Requireable<number>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onAfterChange: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtRange;
