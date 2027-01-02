// md5:240c032c6a9ca22bf547f9b3d7ca10bb true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components to connect for share functionality @keywords share components button include */
export type ShareComponents = ButtonComponentInclude;
/** Available share events @keywords share emits events network copy */
export type ShareEmits = {
    /** Link sent to network or system dialog @keywords share network native url */
    share: [network: ShareNetwork | 'native', url: string];
    /** Link copied to clipboard @keywords copy clipboard value */
    copy: [value: string];
};
/** Available properties and methods exposed by Share @keywords share expose ref */
export interface ShareExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for Share @keywords share slots slot default */
export interface ShareSlots {
    /** Additional content after buttons @keywords slot default content */
    default?(props: Record<string, never>): any;
}
/** CSS class names for Share subclasses @keywords share classes css */
export type ShareClasses = {
    /** Root element classes @keywords root main */
    main: ConstrClass;
    list: string;
    button: string;
    status: string;
};