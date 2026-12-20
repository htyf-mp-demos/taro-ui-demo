import PropTypes from 'prop-types';
import { AtFloatLayoutProps } from '../../../types/float-layout';
declare function AtFloatLayout({ title, isOpened, scrollY, scrollX, scrollWithAnimation, scrollTop, scrollLeft, upperThreshold, lowerThreshold, closeOnClickOverlay, position, className, children, onClose, onScroll, onScrollToLower, onScrollToUpper }: AtFloatLayoutProps): JSX.Element;
declare namespace AtFloatLayout {
    var propTypes: {
        title: PropTypes.Requireable<string>;
        isOpened: PropTypes.Requireable<boolean>;
        scrollY: PropTypes.Requireable<boolean>;
        scrollX: PropTypes.Requireable<boolean>;
        scrollTop: PropTypes.Requireable<number>;
        scrollLeft: PropTypes.Requireable<number>;
        upperThreshold: PropTypes.Requireable<number>;
        lowerThreshold: PropTypes.Requireable<number>;
        scrollWithAnimation: PropTypes.Requireable<boolean>;
        closeOnClickOverlay: PropTypes.Requireable<boolean>;
        position: PropTypes.Requireable<string>;
        onClose: PropTypes.Requireable<(...args: any[]) => any>;
        onScroll: PropTypes.Requireable<(...args: any[]) => any>;
        onScrollToLower: PropTypes.Requireable<(...args: any[]) => any>;
        onScrollToUpper: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtFloatLayout;
