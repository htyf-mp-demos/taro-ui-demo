import PropTypes from 'prop-types';
import { AtTabBarProps } from '../../../types/tab-bar';
declare function AtTabBar({ customStyle, className, fixed, backgroundColor, tabList, current, color, iconSize, fontSize, selectedColor, onClick }: AtTabBarProps): JSX.Element;
declare namespace AtTabBar {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        fixed: PropTypes.Requireable<boolean>;
        backgroundColor: PropTypes.Requireable<string>;
        current: PropTypes.Requireable<number>;
        iconSize: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        fontSize: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        color: PropTypes.Requireable<string>;
        selectedColor: PropTypes.Requireable<string>;
        tabList: PropTypes.Requireable<any[]>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtTabBar;
