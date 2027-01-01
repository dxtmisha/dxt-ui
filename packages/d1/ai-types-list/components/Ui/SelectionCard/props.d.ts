// md5:8974be47a65ee322cf53b41035052d6a true
import { type SelectionCardPropsBasic } from '@dxtmisha/constructor/SelectionCard';
/** Available option values for selection card props @keywords propsValues options indicatorPosition size palette */
export declare const propsValues: {
    indicatorPosition: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    indicatorPosition?: 'start' | 'end';
    horizontal?: boolean;
    compact?: boolean;
    block?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    invalid?: boolean;
    size?: 'sm' | 'md' | 'lg';
    roundedFull?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties of the selection card @keywords selectionCard props types */
export type SelectionCardProps = SelectionCardPropsBasic<IconProps, ImageProps, BadgeProps> & PropsToken;
/** Default values for the selection card properties @keywords default props values */
export declare const defaults: Record<never, never>;
export {};