import PropTypes from 'prop-types';
import { AtCountDownProps } from '../../../types/countdown';
declare function AtCountdown({ customStyle, className, format, isCard, isShowDay, isShowHour, isShowMinute, day, hours, minutes, seconds, onTimeUp }: AtCountDownProps): JSX.Element;
declare namespace AtCountdown {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        isCard: PropTypes.Requireable<boolean>;
        isShowDay: PropTypes.Requireable<boolean>;
        isShowHour: PropTypes.Requireable<boolean>;
        isShowMinute: PropTypes.Requireable<boolean>;
        format: PropTypes.Requireable<object>;
        day: PropTypes.Requireable<number>;
        hours: PropTypes.Requireable<number>;
        minutes: PropTypes.Requireable<number>;
        seconds: PropTypes.Requireable<number>;
        onTimeUp: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtCountdown;
