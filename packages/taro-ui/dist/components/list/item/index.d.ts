import PropTypes from 'prop-types';
import { AtListItemProps } from '../../../../types/list';
declare function AtListItem({ note, disabled, title, thumb, isSwitch, hasBorder, switchColor, switchIsCheck, extraText, extraThumb, iconInfo, arrow, icon, className, onClick, onSwitchChange }: AtListItemProps): JSX.Element;
declare namespace AtListItem {
    var propTypes: {
        note: PropTypes.Requireable<NonNullable<string | PropTypes.ReactElementLike | null | undefined>>;
        disabled: PropTypes.Requireable<boolean>;
        title: PropTypes.Requireable<NonNullable<string | PropTypes.ReactElementLike | null | undefined>>;
        thumb: PropTypes.Requireable<string>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        isSwitch: PropTypes.Requireable<boolean>;
        hasBorder: PropTypes.Requireable<boolean>;
        switchColor: PropTypes.Requireable<string>;
        switchIsCheck: PropTypes.Requireable<boolean>;
        extraText: PropTypes.Requireable<NonNullable<string | PropTypes.ReactElementLike | null | undefined>>;
        extraThumb: PropTypes.Requireable<string>;
        onSwitchChange: PropTypes.Requireable<(...args: any[]) => any>;
        arrow: PropTypes.Requireable<string>;
        iconInfo: PropTypes.Requireable<PropTypes.InferProps<{
            size: PropTypes.Requireable<number>;
            value: PropTypes.Requireable<string>;
            color: PropTypes.Requireable<string>;
            prefixClass: PropTypes.Requireable<string>;
            customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
            className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        }>>;
    };
}
export default AtListItem;
