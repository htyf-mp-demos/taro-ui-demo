import PropTypes from 'prop-types';
import { AtNoticeBarProps } from '../../../types/noticebar';
declare function AtNoticebar({ close, single, marquee, speed, moreText, showMore, icon, customStyle, className, children, onClose, onGotoMore }: AtNoticeBarProps): JSX.Element | boolean;
declare namespace AtNoticebar {
    var propTypes: {
        close: PropTypes.Requireable<boolean>;
        single: PropTypes.Requireable<boolean>;
        marquee: PropTypes.Requireable<boolean>;
        speed: PropTypes.Requireable<number>;
        moreText: PropTypes.Requireable<string>;
        showMore: PropTypes.Requireable<boolean>;
        icon: PropTypes.Requireable<string>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
        onGotoMore: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtNoticebar;
