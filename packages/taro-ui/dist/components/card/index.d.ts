import PropTypes from 'prop-types';
import { AtCardProps } from '../../../types/card';
declare function AtCard({ title, note, extra, extraStyle, thumb, isFull, icon, renderIcon, className, children, onClick }: AtCardProps): JSX.Element;
declare namespace AtCard {
    var propTypes: {
        note: PropTypes.Requireable<string>;
        isFull: PropTypes.Requireable<boolean>;
        thumb: PropTypes.Requireable<string>;
        title: PropTypes.Requireable<string>;
        extra: PropTypes.Requireable<NonNullable<string | PropTypes.ReactElementLike | null | undefined>>;
        icon: PropTypes.Requireable<object>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        renderIcon: PropTypes.Requireable<NonNullable<string | PropTypes.ReactElementLike | null | undefined>>;
        extraStyle: PropTypes.Requireable<object>;
    };
}
export default AtCard;
