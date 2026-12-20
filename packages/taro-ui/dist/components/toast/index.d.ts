import PropTypes from 'prop-types';
import { AtToastProps } from '../../../types/toast';
declare function AtToast({ duration, isOpened, customStyle, text, icon, status, image, hasMask, className, onClick, onClose }: AtToastProps): JSX.Element | null;
declare namespace AtToast {
    var propTypes: {
        text: PropTypes.Requireable<string>;
        icon: PropTypes.Requireable<string>;
        hasMask: PropTypes.Requireable<boolean>;
        image: PropTypes.Requireable<string>;
        isOpened: PropTypes.Requireable<boolean>;
        duration: PropTypes.Requireable<number>;
        status: PropTypes.Requireable<string>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtToast;
