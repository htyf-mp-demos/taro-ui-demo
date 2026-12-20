import PropTypes from 'prop-types';
import { AtDividerProps } from '../../../types/divider';
declare function AtDivider({ className, customStyle, content, height, fontColor, fontSize, lineColor, children }: AtDividerProps): JSX.Element;
declare namespace AtDivider {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        content: PropTypes.Requireable<string>;
        height: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        fontColor: PropTypes.Requireable<string>;
        fontSize: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        lineColor: PropTypes.Requireable<string>;
    };
}
export default AtDivider;
