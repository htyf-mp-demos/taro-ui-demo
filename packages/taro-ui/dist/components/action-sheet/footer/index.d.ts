import PropTypes from 'prop-types';
import { AtActionSheetFooterProps } from '../../../../types/action-sheet';
declare function AtActionSheetFooter({ className, children, onClick }: AtActionSheetFooterProps): JSX.Element;
declare namespace AtActionSheetFooter {
    var propTypes: {
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtActionSheetFooter;
