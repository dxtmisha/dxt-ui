// md5:1ed77acbbe3e2f2567fdd6563dba7f5a true
import type { ConstrBind } from '@dxtmisha/functional';
type ChatReactionsPropsToken = {
    disabled?: boolean;
};
/** Base properties of the ChatReactions component: reaction list, add-reaction button and chip attributes. @keywords ChatReactions props reactions list addable iconAdd chipAttrs */
export type ChatReactionsPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Chip extends ChipPropsBasic = ChipPropsBasic> = AriaLabelPropsInclude & ButtonPropsInclude<Button> & TextAddReactionPropsInclude & {
    /** Reactions with counters. @keywords reactions list counters */
    list?: readonly ChatReactionItem[];
    /** Shows the button that adds a reaction. @keywords addable add reaction button */
    addable?: boolean;
    /** Icon of the add-reaction button. @keywords iconAdd add button icon */
    iconAdd?: IconValue<Icon>;
    /** Additional attributes for each Chip. @keywords chipAttrs chip attributes */
    chipAttrs?: ConstrBind<Chip>;
};
/** Type describing incoming properties of ChatReactions. @keywords ChatReactions props type */
export type ChatReactionsProps = ChatReactionsPropsBasic & ChatReactionsPropsToken;
/** Default property values for ChatReactions. @keywords defaults ChatReactions iconAdd */
export declare const defaultsChatReactions: {
    iconAdd: string;
};