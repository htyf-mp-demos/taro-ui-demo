import PropTypes from 'prop-types';
import { AtMessageProps } from '../../../types/message';
declare function AtMessage({ customStyle, className }: AtMessageProps): JSX.Element;
declare namespace AtMessage {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
    };
}
export default AtMessage;
