import PropTypes from 'prop-types';
import { AtModalActionProps } from '../../../../types/modal';
declare function AtModalAction({ isSimple, className, children }: AtModalActionProps): JSX.Element;
declare namespace AtModalAction {
    var propTypes: {
        isSimple: PropTypes.Requireable<boolean>;
    };
}
export default AtModalAction;
