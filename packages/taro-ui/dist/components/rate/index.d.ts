import PropTypes from 'prop-types';
import { AtRateProps } from '../../../types/rate';
declare function AtRate({ customStyle, className, value, max, size, margin, onChange }: AtRateProps): JSX.Element;
declare namespace AtRate {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        size: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        value: PropTypes.Requireable<number>;
        max: PropTypes.Requireable<number>;
        margin: PropTypes.Requireable<number>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtRate;
