// md5:e2a5e3b5f2cc6e50cbb654f0b96e37b9 true
/** MapControlGeolocation design token properties. @keywords map control geolocation design tokens disabled */
type MapControlGeolocationPropsToken = {
  disabled?: boolean;
};
/**
 * Basic properties of the MapControlGeolocation component. @keywords map control geolocation props basic geolocation provider flyTo zoom resolvePlace
 */
export type MapControlGeolocationPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = ButtonPropsInclude<Button> & TextMapGeolocationPropsInclude & {
  /** Explicit geolocation service instance. @keywords geolocation service instance contract */
  geolocation?: MapGeolocationContract;
  /** Browser geolocation request options. @keywords geolocation options request browser */
  geolocationOptions?: MapGeolocationOptions;
  /** Optional provider override for standalone usage. @keywords provider override standalone */
  provider?: MapProviderName;
  /** Optional provider country code override. @keywords provider country code override */
  providerCountryCode?: string;
  /** Whether to smoothly move the map to located coordinates. @keywords flyTo map move animate */
  flyTo?: boolean;
  /** Target zoom level when moving the map. @keywords zoom level target map */
  zoom?: MapZoom;
  /** Whether to reverse geocode located coordinates into a place object. @keywords resolvePlace reverse geocode place */
  resolvePlace?: boolean;
  /** Disabled state. @keywords disabled state */
  disabled?: boolean;
  /** Custom icon for the geolocation button. @keywords icon geolocation button custom */
  iconGeolocation?: IconValue;
};
/** Incoming properties. @keywords map control geolocation props incoming */
export type MapControlGeolocationProps = MapControlGeolocationPropsBasic & MapControlGeolocationPropsToken;
/** Default values for MapControlGeolocation properties. @keywords defaults map control geolocation */
export declare const defaultsMapControlGeolocation: {
  flyTo: boolean;
  resolvePlace: boolean;
  iconGeolocation: string;
};