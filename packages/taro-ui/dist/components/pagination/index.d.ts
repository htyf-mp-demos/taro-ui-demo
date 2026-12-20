import PropTypes from 'prop-types';
import { AtPaginationProps } from '../../../types/pagination';
declare function AtPagination({ current, total, pageSize, icon, customStyle, className, onPageChange }: AtPaginationProps): JSX.Element;
declare namespace AtPagination {
    var propTypes: {
        current: PropTypes.Requireable<number>;
        total: PropTypes.Requireable<number>;
        pageSize: PropTypes.Requireable<number>;
        icon: PropTypes.Requireable<boolean>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        onPageChange: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtPagination;
