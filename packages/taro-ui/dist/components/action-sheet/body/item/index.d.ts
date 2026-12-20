import PropTypes from 'prop-types';
import { AtActionSheetItemProps } from '../../../../../types/action-sheet';
declare function AtActionSheetItem({ className, children, onClick }: AtActionSheetItemProps): JSX.Element;
declare namespace AtActionSheetItem {
    var propTypes: {
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtActionSheetItem;
