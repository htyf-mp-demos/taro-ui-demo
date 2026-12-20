import PropTypes from 'prop-types';
import { AtProgressProps } from '../../../types/progress';
declare function AtProgress({ color, percent: percentProp, strokeWidth, status, isHidePercent, className }: AtProgressProps): JSX.Element;
declare namespace AtProgress {
    var propTypes: {
        color: PropTypes.Requireable<string>;
        status: PropTypes.Requireable<string>;
        percent: PropTypes.Requireable<number>;
        strokeWidth: PropTypes.Requireable<number>;
        isHidePercent: PropTypes.Requireable<boolean>;
    };
}
export default AtProgress;
