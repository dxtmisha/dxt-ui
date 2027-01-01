// md5:f8aeda6492f7ff98541a593bdd088b7e true
import { type Ref } from 'vue';
/** Scroll sticky bindings: element ref, class and keyboard tab index. @keywords scroll, sticky, bind, ref, tabindex */
export type ScrollStickyBind = {
    /** Element reference */
    ref: Ref<HTMLElement | undefined>;
    /** CSS class name */
    class: string | undefined;
    /** Tab index enabling keyboard horizontal scrolling */
    tabindex?: number;
};
/** Slot item structure combining base, scroll, context and combined scroll sticky bindings. @keywords scroll, sticky, slot, binds, context */
export type ScrollStickyBindItem = ScrollStickyBind & {
    /** Combined bindings */
    binds: ScrollStickyBind;
    /** Scroll bindings */
    bindsScroll: ScrollStickyBind;
    /** Context bindings */
    bindsContext: ScrollStickyBind;
};
/** Component inclusion structure exposing the scroll sticky instance. @keywords scroll, sticky, component, include, instance */
export type ScrollStickyComponentInclude = {
    /** Scroll sticky component instance */
    scrollSticky?: object;
};