import PropTypes from 'prop-types';
import { AtLoadMoreProps } from '../../../types/load-more';
declare function AtLoadMore({ className, customStyle, loadingText, moreText, status, moreBtnStyle, noMoreTextStyle, noMoreText, onClick }: AtLoadMoreProps): JSX.Element;
declare namespace AtLoadMore {
    var propTypes: {
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        noMoreTextStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        moreBtnStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        status: PropTypes.Requireable<string>;
        loadingText: PropTypes.Requireable<string>;
        moreText: PropTypes.Requireable<string>;
        noMoreText: PropTypes.Requireable<string>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export default AtLoadMore;
