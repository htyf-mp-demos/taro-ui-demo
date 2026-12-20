import PropTypes from 'prop-types';
interface AtLoadingProps {
    size?: string | number;
    color?: string | number;
}
declare function AtLoading({ color, size }: AtLoadingProps): JSX.Element;
declare namespace AtLoading {
    var propTypes: {
        size: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        color: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
    };
}
export default AtLoading;
