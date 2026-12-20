import PropTypes from 'prop-types';
import { AtActivityIndicatorProps } from '../../../types/activity-indicator';
declare function AtActivityIndicator({ color, size, mode, content, className, isOpened }: AtActivityIndicatorProps): JSX.Element;
declare namespace AtActivityIndicator {
    var propTypes: {
        size: PropTypes.Requireable<number>;
        mode: PropTypes.Requireable<string>;
        color: PropTypes.Requireable<string>;
        content: PropTypes.Requireable<string>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        isOpened: PropTypes.Requireable<boolean>;
    };
}
export default AtActivityIndicator;
