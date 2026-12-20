import PropTypes from 'prop-types';
import { AtSegmentedControlProps } from '../../../types/segmented-control';
declare function AtSegmentedControl({ customStyle, className, disabled, values, selectedColor, current, color, fontSize, onClick }: AtSegmentedControlProps): JSX.Element;
declare namespace AtSegmentedControl {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        current: PropTypes.Requireable<number>;
        color: PropTypes.Requireable<string>;
        fontSize: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        disabled: PropTypes.Requireable<boolean>;
        values: PropTypes.Requireable<any[]>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtSegmentedControl;
