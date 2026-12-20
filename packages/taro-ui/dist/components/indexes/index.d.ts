import PropTypes from 'prop-types';
import { AtIndexesProps } from '../../../types/indexes';
declare function AtIndexes({ customStyle, className, animation, topKey, isVibrate, isShowToast, list, onClick, onScrollIntoView, children }: AtIndexesProps): JSX.Element;
declare namespace AtIndexes {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        animation: PropTypes.Requireable<boolean>;
        isVibrate: PropTypes.Requireable<boolean>;
        isShowToast: PropTypes.Requireable<boolean>;
        topKey: PropTypes.Requireable<string>;
        list: PropTypes.Requireable<any[]>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        onScrollIntoView: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtIndexes;
