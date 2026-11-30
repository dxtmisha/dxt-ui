// md5:ecec38603374bf9d9a4bde6240786e09 true
import type { ConstrBind } from '@dxtmisha/functional';

export type ChipComponentInclude = {
  chip?: object;
};

/** Properties for embedding a Chip component with bound attributes. @keywords chip props include embed attrs */
export type ChipPropsInclude<Chip extends ChipPropsBasic = ChipPropsBasic> = {
  chipAttrs?: ConstrBind<Chip>;
};