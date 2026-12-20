import PropTypes from 'prop-types';
import { AtRadioProps } from '../../../types/radio';
declare function AtRadio({ customStyle, className, value, options, onClick }: AtRadioProps<any>): JSX.Element;
declare namespace AtRadio {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        value: PropTypes.Requireable<string>;
        options: PropTypes.Requireable<any[]>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtRadio;
