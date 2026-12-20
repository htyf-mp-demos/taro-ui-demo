import PropTypes from 'prop-types';
import { AtAccordionProps } from '../../../types/accordion';
declare function AtAccordion({ open, customStyle, className, title, note, icon, hasBorder, isAnimation, children, onClick }: AtAccordionProps): JSX.Element;
declare namespace AtAccordion {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        open: PropTypes.Requireable<boolean>;
        isAnimation: PropTypes.Requireable<boolean>;
        title: PropTypes.Requireable<string>;
        note: PropTypes.Requireable<string>;
        icon: PropTypes.Requireable<object>;
        hasBorder: PropTypes.Requireable<boolean>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtAccordion;
