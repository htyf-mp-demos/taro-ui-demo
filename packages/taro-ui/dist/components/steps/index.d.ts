import PropTypes from 'prop-types';
import { AtStepsProps } from '../../../types/steps';
declare function AtSteps({ customStyle, className, current, items, onChange }: AtStepsProps): JSX.Element;
declare namespace AtSteps {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        current: PropTypes.Requireable<number>;
        items: PropTypes.Requireable<any[]>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtSteps;
