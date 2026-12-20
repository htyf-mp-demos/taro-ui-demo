import PropTypes from 'prop-types';
import { AtCurtainProps } from '../../../types/curtain';
declare function AtCurtain({ className, customStyle, isOpened, closeBtnPosition, onClose, children }: AtCurtainProps): JSX.Element;
declare namespace AtCurtain {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        isOpened: PropTypes.Requireable<boolean>;
        closeBtnPosition: PropTypes.Requireable<string>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtCurtain;
