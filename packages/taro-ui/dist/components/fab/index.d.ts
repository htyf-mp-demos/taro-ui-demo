import PropTypes from 'prop-types';
import { AtFabProps } from '../../../types/fab';
declare function AtFab({ size, className, children, onClick }: AtFabProps): JSX.Element;
declare namespace AtFab {
    var propTypes: {
        size: PropTypes.Requireable<string>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtFab;
