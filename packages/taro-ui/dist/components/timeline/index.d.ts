import PropTypes from 'prop-types';
import { AtTimelineProps } from '../../../types/timeline';
declare function AtTimeline({ pending, items, customStyle, className, onClickItem }: AtTimelineProps): JSX.Element;
declare namespace AtTimeline {
    var propTypes: {
        pending: PropTypes.Requireable<boolean>;
        items: PropTypes.Requireable<(object | null | undefined)[]>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
    };
}
export default AtTimeline;
