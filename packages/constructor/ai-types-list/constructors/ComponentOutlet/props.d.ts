// md5:abf6934b33f4ec7f019258b478e59bdb true
import type { ConstrItem } from '@dxtmisha/functional';
type ComponentOutletPropsToken = {};
/** ComponentOutlet props: resolves a component registered by name and forwards extra props. @keywords ComponentOutlet props name ComponentStorage */
export type ComponentOutletPropsBasic = {
    /** Registered component name in ComponentStorage. */
    name?: string;
    /** Additional properties passed to the resolved component. */
    props?: ConstrItem;
};
/** Incoming ComponentOutlet props combining basic props and design tokens. @keywords ComponentOutlet props type */
export type ComponentOutletProps = ComponentOutletPropsBasic & ComponentOutletPropsToken;
/** Default values for ComponentOutlet properties. @keywords ComponentOutlet defaults */
export declare const defaultsComponentOutlet: {};