// md5:f2e7e033d37ca51c8636ee76824910d0 true
import type { ConstrBind } from '@dxtmisha/functional';

export type AlertLinkComponentInclude = {
  alertLink?: object;
};

/** Emitted events for nested alert links. @keywords alert, link, emits, events */
export type AlertLinkEmitsInclude = {
  link: [event: MouseEvent, value: EventClickValue];
  linkLite: [value: EventClickValue];
};

/** Properties for nested alert links. @keywords alert, link, props */
export type AlertLinkPropsInclude<AlertLinkProps extends AlertLinkPropsBasic = AlertLinkPropsBasic> = {
  links?: ConstrBind<AlertLinkProps>[];
  linksAttrs?: ConstrBind<AlertLinkProps>;
};