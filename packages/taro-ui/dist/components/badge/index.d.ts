import PropTypes from 'prop-types';
import { AtBadgeProps } from '../../../types/badge';
declare function AtBadge({ dot, value, maxValue, customStyle, className, children }: AtBadgeProps): JSX.Element;
declare namespace AtBadge {
    var propTypes: {
        dot: PropTypes.Requireable<boolean>;
        value: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        maxValue: PropTypes.Requireable<number>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
    };
}
export default AtBadge;
