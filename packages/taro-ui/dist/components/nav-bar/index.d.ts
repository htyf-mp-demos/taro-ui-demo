import PropTypes from 'prop-types';
import { AtNavBarProps } from '../../../types/nav-bar';
declare function AtNavBar({ customStyle, className, fixed, border, color, leftIconType, leftText, title, rightFirstIconType, rightSecondIconType, children, onClickLeftIcon, onClickRgIconSt, onClickRgIconNd, onClickTitle }: AtNavBarProps): JSX.Element;
declare namespace AtNavBar {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        fixed: PropTypes.Requireable<boolean>;
        border: PropTypes.Requireable<boolean>;
        color: PropTypes.Requireable<string>;
        leftIconType: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        leftText: PropTypes.Requireable<string>;
        title: PropTypes.Requireable<string>;
        rightFirstIconType: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        rightSecondIconType: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        onClickLeftIcon: PropTypes.Requireable<(...args: any[]) => any>;
        onClickRgIconSt: PropTypes.Requireable<(...args: any[]) => any>;
        onClickRgIconNd: PropTypes.Requireable<(...args: any[]) => any>;
        onClickTitle: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtNavBar;
