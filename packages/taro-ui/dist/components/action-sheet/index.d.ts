import PropTypes from 'prop-types';
import { AtActionSheetProps } from '../../../types/action-sheet';
declare function AtActionSheet({ title, cancelText, isOpened, className, children, onClose, onCancel }: AtActionSheetProps): JSX.Element;
declare namespace AtActionSheet {
    var propTypes: {
        title: PropTypes.Requireable<string>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
        onCancel: PropTypes.Requireable<(...args: any[]) => any>;
        isOpened: PropTypes.Validator<boolean>;
        cancelText: PropTypes.Requireable<string>;
    };
}
export default AtActionSheet;
