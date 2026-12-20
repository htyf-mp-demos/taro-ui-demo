import PropTypes from 'prop-types';
import { AtTabsPaneProps } from '../../../types/tabs-pane';
declare function AtTabsPane({ customStyle, className, tabDirection, index, current, children }: AtTabsPaneProps): JSX.Element;
declare namespace AtTabsPane {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        tabDirection: PropTypes.Requireable<string>;
        index: PropTypes.Requireable<number>;
        current: PropTypes.Requireable<number>;
    };
}
export default AtTabsPane;
