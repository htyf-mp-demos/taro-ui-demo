import PropTypes from 'prop-types';
import { AtFormProps } from '../../../types/form';
declare function AtForm({ customStyle, className, reportSubmit, onSubmit, onReset, children }: AtFormProps): JSX.Element;
declare namespace AtForm {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        reportSubmit: PropTypes.Requireable<boolean>;
        onSubmit: PropTypes.Requireable<(...args: any[]) => any>;
        onReset: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtForm;
