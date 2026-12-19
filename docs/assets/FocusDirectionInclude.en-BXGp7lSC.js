import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FocusDirectionInclude - Directional Keyboard Focus Controller`}),`
`,c.jsx(n.h1,{id:`focusdirectioninclude-class`,children:`FocusDirectionInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` class is an `,c.jsx(n.strong,{children:`Orchestrator Inclusion Class`}),` extending `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` to manage 2D directional keyboard focus navigation across child elements via arrow keys (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowRight`}),`), `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` activation, and `,c.jsx(n.code,{children:`aria-activedescendant`}),` tracking while keeping browser focus on the parent container.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Delegated Modular Architecture`}),` — composes `,c.jsx(n.code,{children:`FocusDirectionActive`}),` (active descendant state, CSS class, and `,c.jsx(n.code,{children:`aria-activedescendant`}),`) and `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` (2D spatial lookup) cleanly inside one orchestrator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Container & Child Bindings`}),` — provides `,c.jsx(n.code,{children:`binds`}),` (`,c.jsx(n.code,{children:`tabindex="0"`}),`, `,c.jsx(n.code,{children:`aria-activedescendant`}),`, `,c.jsx(n.code,{children:`onFocus`}),`, `,c.jsx(n.code,{children:`onBlur`}),`) for the container and `,c.jsx(n.code,{children:`bindsItem()`}),` (`,c.jsx(n.code,{children:`tabindex="-1"`}),`) for child elements without mutating input objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Enable Control`}),` — supports static booleans or reactive getter callbacks via `,c.jsx(n.code,{children:`control`}),` (`,c.jsx(n.code,{children:`FunctionOr<boolean | undefined>`}),`), synchronously watching reactive getters (`,c.jsx(n.code,{children:`flush: 'sync'`}),`) to detach listeners and clear active state immediately when disabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IME & Modifier Shortcut Guards`}),` — ignores keyboard navigation and `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` clicks during active IME composition (`,c.jsx(n.code,{children:`event.isComposing`}),`) or when modifier keys (`,c.jsx(n.code,{children:`Ctrl`}),`, `,c.jsx(n.code,{children:`Alt`}),`, `,c.jsx(n.code,{children:`Meta`}),`) are pressed (`,c.jsx(n.code,{children:`isMetaKey`}),`), preserving CJK/Vietnamese Telex/VNI input and browser shortcuts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Lifecycle Cleanup`}),` — extends `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` to clean up `,c.jsx(n.code,{children:`keydown`}),` listeners, reactive `,c.jsx(n.code,{children:`control`}),` watchers, and active element references in `,c.jsx(n.code,{children:`onUnmounted()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — renders deterministic `,c.jsx(n.code,{children:`binds`}),` and `,c.jsx(n.code,{children:`bindsItem()`}),` attributes in server-side rendering without touching browser globals until `,c.jsx(n.code,{children:`onFocus()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the directional focus controller along with its `,c.jsx(n.code,{children:`FocusDirectionActive`}),` and `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` sub-instances.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Reference, raw element, or getter returning the parent container element (or `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS selector for child elements participating in directional focus.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS selector prioritizing the default active element on focus.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — CSS class name applied to the active child element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`control: FunctionOr<boolean | undefined> = true`}),` — Boolean flag or getter controlling whether directional focus is enabled.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FocusDirectionInclude<E>`}),` — Initialized focus direction controller instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const focusDirection = new FocusDirectionInclude(
  container,
  '.grid__item',
  '.grid__item--selected',
  'grid__item--focus',
  () => !props.disabled
)
`})}),`
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — Returns `,c.jsx(n.code,{children:`{ tabindex: 0, ...active.aria, onFocus, onBlur }`}),` when enabled via `,c.jsx(n.code,{children:`is()`}),`, or `,c.jsx(n.code,{children:`{}`}),` when disabled.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`accessors--state`,children:`Accessors & State`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Evaluates `,c.jsx(n.code,{children:`control`}),` and returns `,c.jsx(n.code,{children:`true`}),` when directional keyboard navigation is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getActive(): FocusDirectionActive<E>`}),` — Returns the managed `,c.jsx(n.code,{children:`FocusDirectionActive`}),` state instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCoordinates(): FocusDirectionCoordinates<E>`}),` — Returns the managed `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` geometry calculator instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bindsItem(extra?: ConstrBind): ConstrBind`}),` — Merges `,c.jsx(n.code,{children:`extra`}),` properties with `,c.jsx(n.code,{children:`tabindex: extra?.tabindex ?? -1`}),` when enabled, or returns a shallow copy of `,c.jsx(n.code,{children:`extra`}),` when disabled.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`event--lifecycle-handlers`,children:`Event & Lifecycle Handlers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFocus = (): void`}),` — Initializes the default active child element via `,c.jsx(n.code,{children:`active.initDefault()`}),` and starts the container `,c.jsx(n.code,{children:`keydown`}),` listener and reactive `,c.jsx(n.code,{children:`control`}),` watcher when enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBlur = (): void`}),` — Stops the `,c.jsx(n.code,{children:`keydown`}),` listener and `,c.jsx(n.code,{children:`control`}),` watcher, and clears the active element state and CSS classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted = (): void`}),` — Stops the `,c.jsx(n.code,{children:`keydown`}),` listener and `,c.jsx(n.code,{children:`control`}),` watcher, and resets cached active references on component unmount.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionInclude`}),` is registered in `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` `,c.jsx(n.code,{children:`constructorItems`}),` (for example, in `,c.jsx(n.code,{children:`Collage`}),` and `,c.jsx(n.code,{children:`Pagination`}),`) and bound directly to root and item VNodes:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { FocusDirectionInclude } from '@dxtmisha/constructor'

export class CustomGrid extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    focusDirection: {
      item: FocusDirectionInclude,
      parameters: () => [
        this.element,
        '.grid__item',
        '.grid__item--selected',
        'grid__item--focus',
        () => this.props.control
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};