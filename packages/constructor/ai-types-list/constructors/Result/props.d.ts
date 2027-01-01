// md5:f0a2176390b44feeec3ce2ae128efff9 true
import type { NumberOrString } from '@dxtmisha/functional';
type ResultPropsToken = {
    status?: 'success' | 'error' | 'warning' | 'info' | 'empty';
    compact?: boolean;
    bordered?: boolean;
};
/** Basic properties of the Result component. @keywords Result props basic component */
export type ResultPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ActionsPropsInclude<Actions> & DescriptionProps & IconPropsInclude<Icon> & ImagePropsInclude<Image> & LabelProps & SkeletonPropsInclude & {
    /** Optional subtitle below the main label. @keywords subtitle label */
    subtitle?: NumberOrString;
    /** Default icon for success status. @keywords icon success status */
    iconSuccess?: IconValue<Icon>;
    /** Default icon for error status. @keywords icon error status */
    iconError?: IconValue<Icon>;
    /** Default icon for warning status. @keywords icon warning status */
    iconWarning?: IconValue<Icon>;
    /** Default icon for info status. @keywords icon info status */
    iconInfo?: IconValue<Icon>;
    /** Default icon for empty status. @keywords icon empty status */
    iconEmpty?: IconValue<Icon>;
};
/** Incoming properties for the Result component. @keywords Result props incoming */
export type ResultProps = ResultPropsBasic & ResultPropsToken;
/** Default values for Result component properties. @keywords Result defaults default values */
export declare const defaultsResult: {
    status: string;
    iconSuccess: string;
    iconError: string;
    iconWarning: string;
    iconInfo: string;
    iconEmpty: string;
};