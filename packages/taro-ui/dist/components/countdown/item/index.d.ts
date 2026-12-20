import PropTypes from 'prop-types';
import { AtCountdownItemProps } from '../../../../types/countdown';
declare function AtCountdownItem({ num, separator }: AtCountdownItemProps): JSX.Element;
declare namespace AtCountdownItem {
    var propTypes: {
        num: PropTypes.Validator<number>;
        separator: PropTypes.Requireable<string>;
    };
}
export default AtCountdownItem;
