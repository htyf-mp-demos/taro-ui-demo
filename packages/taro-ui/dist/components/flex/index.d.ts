import PropTypes from 'prop-types';
import { AtFlexProps } from '../../../types/flex';
declare function AtFlex(props: AtFlexProps): JSX.Element;
declare namespace AtFlex {
    var propTypes: {
        wrap: PropTypes.Requireable<string>;
        align: PropTypes.Requireable<string>;
        justify: PropTypes.Requireable<string>;
        dirction: PropTypes.Requireable<string>;
        alignContent: PropTypes.Requireable<string>;
    };
}
export default AtFlex;
