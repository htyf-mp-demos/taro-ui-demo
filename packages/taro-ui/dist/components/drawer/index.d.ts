import PropTypes from 'prop-types';
import { AtDrawerProps } from '../../../types/drawer';
declare function AtDrawer({ show, mask, width, right, items, className, children, onItemClick, onClose }: AtDrawerProps): JSX.Element;
declare namespace AtDrawer {
    var propTypes: {
        show: PropTypes.Requireable<boolean>;
        mask: PropTypes.Requireable<boolean>;
        width: PropTypes.Requireable<string>;
        items: PropTypes.Requireable<(string | null | undefined)[]>;
        onItemClick: PropTypes.Requireable<(...args: any[]) => any>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtDrawer;
