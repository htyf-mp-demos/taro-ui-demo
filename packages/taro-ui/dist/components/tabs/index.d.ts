import PropTypes from 'prop-types';
import { AtTabsProps } from '../../../types/tabs';
declare function AtTabs({ customStyle, className, tabDirection, height, current, swipeable, scroll, animated, tabList, onClick, children }: AtTabsProps): JSX.Element;
declare namespace AtTabs {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        height: PropTypes.Requireable<string>;
        tabDirection: PropTypes.Requireable<string>;
        current: PropTypes.Requireable<number>;
        swipeable: PropTypes.Requireable<boolean>;
        scroll: PropTypes.Requireable<boolean>;
        animated: PropTypes.Requireable<boolean>;
        tabList: PropTypes.Requireable<any[]>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtTabs;
