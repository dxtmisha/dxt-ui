// md5:f35023d4c5267683f592773a6209dd27 true
import type { MapGeolocationOptions } from '@dxtmisha/maps';
type InputAddressPropsToken = {};
/** Properties for InputAddress component; extends InputPlace with optional geolocation detection. @keywords InputAddress, props, geolocation, address input, map */
export type InputAddressPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = InputPlacePropsBasic<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress, Menu> & ButtonPropsInclude<Button> & TextEnterAddressPropsInclude & TextMapGeolocationPropsInclude & {
    /** Whether to show current-location detection button. @keywords geolocation, button, show */
    showGeolocation?: boolean;
    /** Explicit geolocation service instance. @keywords geolocation, service, instance */
    geolocation?: MapGeolocationContract;
    /** Browser geolocation request options. @keywords geolocation, options, browser */
    geolocationOptions?: MapGeolocationOptions;
    /** Custom icon for the geolocation trigger button. @keywords geolocation, icon, button */
    iconGeolocation?: IconValue;
};
export type InputAddressProps = InputAddressPropsBasic & InputAddressPropsToken;
/** Default values for InputAddress properties. @keywords defaults, InputAddress, config */
export declare const defaultsInputAddress: {
    placeType: string;
    autocomplete: string;
    showGeolocation: boolean;
    iconGeolocation: string;
    type: string;
    valueMode: string;
    querySeparator: string;
    fetchDetails: boolean;
    minQuery: number;
    delay: number;
    openOnFocus: boolean;
};