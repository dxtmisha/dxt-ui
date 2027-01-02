// md5:a46e40429224dcdc0afbffae4e749bdd true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type FigureComponents = ImageComponentInclude;
export type FigureEmits = {};
export interface FigureExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface FigureSlots {
    /** Replaces the image with video, chart or other content @keywords figure slot media content */
    default?(props: Record<string, never>): any;
    /** Replaces the caption @keywords figure slot caption */
    caption?(props: Record<string, never>): any;
}
export type FigureClasses = {
    /** Root element classes @keywords figure classes root */
    main: ConstrClass;
    media: string;
    image: string;
    caption: string;
    text: string;
    source: string;
};