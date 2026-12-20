import PropTypes from 'prop-types';
import { AtFlexItemProps } from '../../../../types/flex';
declare function AtFlexItem(props: AtFlexItemProps): JSX.Element;
declare namespace AtFlexItem {
    var propTypes: {
        isAuto: PropTypes.Requireable<boolean>;
        isWrap: PropTypes.Requireable<boolean>;
        align: PropTypes.Requireable<string>;
        size: PropTypes.Requireable<number>;
        offset: PropTypes.Requireable<number>;
    };
}
export default AtFlexItem;
