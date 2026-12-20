import PropTypes from 'prop-types';
import { AtSwitchProps } from '../../../types/switch';
declare function AtSwitch({ customStyle, className, title, color, border, disabled, checked, onChange }: AtSwitchProps): JSX.Element;
declare namespace AtSwitch {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        title: PropTypes.Requireable<string>;
        color: PropTypes.Requireable<string>;
        checked: PropTypes.Requireable<boolean>;
        border: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtSwitch;
