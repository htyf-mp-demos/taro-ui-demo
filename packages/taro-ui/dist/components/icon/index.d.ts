import PropTypes from 'prop-types';
import { AtIconProps } from '../../../types/icon';
declare function AtIcon({ customStyle, className, prefixClass, value, color, size, onClick }: AtIconProps): JSX.Element;
declare namespace AtIcon {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        prefixClass: PropTypes.Requireable<string>;
        value: PropTypes.Requireable<string>;
        color: PropTypes.Requireable<string>;
        size: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtIcon;
