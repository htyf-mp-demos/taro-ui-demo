import PropTypes from 'prop-types';
import { AtListProps } from '../../../types/list';
declare function AtList({ hasBorder, className, children }: AtListProps): JSX.Element;
declare namespace AtList {
    var propTypes: {
        hasBorder: PropTypes.Requireable<boolean>;
    };
}
export default AtList;
