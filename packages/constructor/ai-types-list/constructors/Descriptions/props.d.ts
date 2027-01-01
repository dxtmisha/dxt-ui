// md5:c23360dd8d08f73163352fedc8bb14f9 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Design token properties for Descriptions. @keywords descriptions token layout bordered dotted striped compact */
type DescriptionsPropsToken = {
    layout?: 'horizontal' | 'vertical';
    bordered?: boolean;
    dotted?: boolean;
    striped?: boolean;
    compact?: boolean;
};
/** Basic properties for Descriptions component. @keywords descriptions props items columns colon iconCopy iconCopied iconAttrs */
export type DescriptionsPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = AriaLabelPropsInclude & DescriptionProps & LabelProps & SchemaPropsInclude & SkeletonPropsInclude & TextCopiedClipboardPropsInclude & TextCopyPropsInclude & {
    /** Key-value items list. @keywords descriptions items */
    items?: readonly DescriptionsItem[];
    /** Number of grid columns (1..6). @keywords descriptions columns */
    columns?: number;
    /** Appends a colon after each term label. @keywords descriptions colon */
    colon?: boolean;
    /** Icon for the copy button. @keywords descriptions iconCopy */
    iconCopy?: IconValue<Icon>;
    /** Icon shown after copying succeeds. @keywords descriptions iconCopied */
    iconCopied?: IconValue<Icon>;
    /** Additional attributes for embedded Icon components. @keywords descriptions iconAttrs */
    iconAttrs?: ConstrBind<Icon>;
};
export type DescriptionsProps = DescriptionsPropsBasic & DescriptionsPropsToken;
/** Default property values for Descriptions. @keywords descriptions defaults */
export declare const defaultsDescriptions: {
    layout: string;
    columns: number;
    colon: boolean;
    iconCopy: string;
    iconCopied: string;
};