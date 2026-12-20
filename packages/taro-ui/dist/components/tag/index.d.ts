import PropTypes from 'prop-types';
import { AtTagProps } from '../../../types/tag';
declare function AtTag({ size, type, name, circle, disabled, active, customStyle, className, children, onClick }: AtTagProps): JSX.Element;
declare namespace AtTag {
    var propTypes: {
        size: PropTypes.Requireable<string>;
        type: PropTypes.Requireable<string>;
        name: PropTypes.Requireable<string>;
        circle: PropTypes.Requireable<boolean>;
        active: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtTag;
