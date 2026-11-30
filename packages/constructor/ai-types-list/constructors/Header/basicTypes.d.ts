// md5:c5b0c7525dad34f22c2377d8a2f97736 true
import type { VNode } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';

/** Connected components required for Header. @keywords header, component */
export type HeaderComponentInclude = {
  /** Header component. */
  header?: object;
};

/** Props configuration for Header integration. @keywords header, props */
export type HeaderPropsInclude<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = LabelProps & CaptionProps & IconPropsInclude<Icon> & {
  /** HTML tag for the header section. */
  tagHeader?: string;
  /** Attributes for Header. */
  headerAttrs?: ConstrBind<Header>;
};

/** Slot definitions for Header integration. @keywords header, slots */
export interface HeaderSlotsInclude extends LabelAlternativeSlots, CaptionSlots {
  /** Slot for trailing content. @keywords slot, trailing */
  trailing?(props?: Record<string, unknown>): VNode[];
}