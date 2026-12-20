import PropTypes from 'prop-types';
import { AtModalProps } from '../../../types/modal';
declare function AtModal({ isOpened, closeOnClickOverlay, title, content, cancelText, confirmText, className, children, onClose, onCancel, onConfirm }: AtModalProps): JSX.Element;
declare namespace AtModal {
    var propTypes: {
        title: PropTypes.Requireable<string>;
        isOpened: PropTypes.Requireable<boolean>;
        onCancel: PropTypes.Requireable<(...args: any[]) => any>;
        onConfirm: PropTypes.Requireable<(...args: any[]) => any>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
        content: PropTypes.Requireable<string>;
        closeOnClickOverlay: PropTypes.Requireable<boolean>;
        cancelText: PropTypes.Requireable<string>;
        confirmText: PropTypes.Requireable<string>;
    };
}
export default AtModal;
