import PropTypes from 'prop-types';
import { AtImagePickerProps } from '../../../types/image-picker';
declare function AtImagePicker({ className, customStyle, files, mode, showAddBtn, multiple, length, count, sizeType, sourceType, onChange, onImageClick, onFail, children }: AtImagePickerProps): JSX.Element;
declare namespace AtImagePicker {
    var propTypes: {
        className: PropTypes.Requireable<NonNullable<string | any[] | null | undefined>>;
        customStyle: PropTypes.Requireable<NonNullable<string | object | null | undefined>>;
        files: PropTypes.Requireable<any[]>;
        mode: PropTypes.Requireable<string>;
        showAddBtn: PropTypes.Requireable<boolean>;
        multiple: PropTypes.Requireable<boolean>;
        length: PropTypes.Requireable<number>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onImageClick: PropTypes.Requireable<(...args: any[]) => any>;
        onFail: PropTypes.Requireable<(...args: any[]) => any>;
        count: PropTypes.Requireable<number>;
        sizeType: PropTypes.Requireable<any[]>;
        sourceType: PropTypes.Requireable<any[]>;
    };
}
export default AtImagePicker;
