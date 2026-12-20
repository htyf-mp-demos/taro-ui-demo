import PropTypes from 'prop-types';
import { AtGridProps } from '../../../types/grid';
declare function AtGrid({ data, mode, columnNum, hasBorder, className, onClick }: AtGridProps): JSX.Element | null;
declare namespace AtGrid {
    var propTypes: {
        mode: PropTypes.Requireable<string>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        hasBorder: PropTypes.Requireable<boolean>;
        columnNum: PropTypes.Requireable<number>;
        data: PropTypes.Requireable<(PropTypes.InferProps<{
            image: PropTypes.Requireable<string>;
            value: PropTypes.Requireable<string>;
            iconInfo: PropTypes.Requireable<PropTypes.InferProps<{
                size: PropTypes.Requireable<number>;
                value: PropTypes.Requireable<string>;
                color: PropTypes.Requireable<string>;
                prefixClass: PropTypes.Requireable<string>;
                customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
                className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
            }>>;
        }> | null | undefined)[]>;
    };
}
export default AtGrid;
