import PropTypes from 'prop-types';
import { AtCheckboxProps } from '../../../types/checkbox';
declare function AtCheckbox({ customStyle, className, options, selectedList, onChange }: AtCheckboxProps<any>): JSX.Element;
declare namespace AtCheckbox {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        options: PropTypes.Requireable<any[]>;
        selectedList: PropTypes.Requireable<any[]>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtCheckbox;
