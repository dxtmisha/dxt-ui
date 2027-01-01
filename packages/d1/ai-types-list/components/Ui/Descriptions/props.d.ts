// md5:510f147ef8d9ef5ab437b2189ae24aea true
import { type DescriptionsPropsBasic } from '@dxtmisha/constructor/Descriptions';
/** Available option values for the component properties. @keywords propsValues descriptions options layout size palette */
export declare const propsValues: {
    layout: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    layout?: 'horizontal' | 'vertical';
    bordered?: boolean;
    dotted?: boolean;
    striped?: boolean;
    compact?: boolean;
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties of the Descriptions component. @keywords descriptions props properties token */
export type DescriptionsProps = DescriptionsPropsBasic<IconProps> & PropsToken;
/** Default values for the Descriptions component properties. @keywords defaults descriptions props values */
export declare const defaults: Record<never, never>;