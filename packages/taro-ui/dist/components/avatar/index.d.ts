import PropTypes from 'prop-types';
import { AtAvatarProps } from '../../../types/avatar';
declare function AtAvatar({ size, circle, text, image, customStyle, className, openData }: AtAvatarProps): JSX.Element;
declare namespace AtAvatar {
    var propTypes: {
        size: PropTypes.Requireable<string>;
        circle: PropTypes.Requireable<boolean>;
        text: PropTypes.Requireable<string>;
        image: PropTypes.Requireable<string>;
        openData: PropTypes.Requireable<object>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
    };
}
export default AtAvatar;
