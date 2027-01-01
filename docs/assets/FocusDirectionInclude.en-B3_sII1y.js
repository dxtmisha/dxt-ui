import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FocusDirectionInclude - Directional Keyboard Focus Controller`}),`
`,c.jsx(t.h1,{id:`focusdirectioninclude-class`,children:`FocusDirectionInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` class is an `,c.jsx(t.strong,{children:`Orchestrator Inclusion Class`}),` extending `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` to manage 2D directional keyboard focus navigation across child elements via arrow keys (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowRight`}),`), `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` activation, and `,c.jsx(t.code,{children:`aria-activedescendant`}),` tracking while keeping browser focus on the parent container.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Delegated Modular Architecture`}),` — composes `,c.jsx(t.code,{children:`FocusDirectionActive`}),` (active descendant state, CSS class, and `,c.jsx(t.code,{children:`aria-activedescendant`}),`) and `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` (2D spatial lookup) cleanly inside one orchestrator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Container & Child Bindings`}),` — provides `,c.jsx(t.code,{children:`binds`}),` (`,c.jsx(t.code,{children:`tabindex="0"`}),`, `,c.jsx(t.code,{children:`aria-activedescendant`}),`, `,c.jsx(t.code,{children:`onFocus`}),`, `,c.jsx(t.code,{children:`onBlur`}),`) for the container and `,c.jsx(t.code,{children:`bindsItem()`}),` (`,c.jsx(t.code,{children:`tabindex="-1"`}),`) for child elements without mutating input objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Enable Control`}),` — supports static booleans or reactive getter callbacks via `,c.jsx(t.code,{children:`control`}),` (`,c.jsx(t.code,{children:`FunctionOr<boolean | undefined>`}),`), synchronously watching reactive getters (`,c.jsx(t.code,{children:`flush: 'sync'`}),`) to detach listeners and clear active state immediately when disabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IME & Modifier Shortcut Guards`}),` — ignores keyboard navigation and `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` clicks during active IME composition (`,c.jsx(t.code,{children:`event.isComposing`}),`) or when modifier keys (`,c.jsx(t.code,{children:`Ctrl`}),`, `,c.jsx(t.code,{children:`Alt`}),`, `,c.jsx(t.code,{children:`Meta`}),`) are pressed (`,c.jsx(t.code,{children:`isMetaKey`}),`), preserving CJK/Vietnamese Telex/VNI input and browser shortcuts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Lifecycle Cleanup`}),` — extends `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` to clean up `,c.jsx(t.code,{children:`keydown`}),` listeners, reactive `,c.jsx(t.code,{children:`control`}),` watchers, and active element references in `,c.jsx(t.code,{children:`onUnmounted()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — renders deterministic `,c.jsx(t.code,{children:`binds`}),` and `,c.jsx(t.code,{children:`bindsItem()`}),` attributes in server-side rendering without touching browser globals until `,c.jsx(t.code,{children:`onFocus()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the directional focus controller along with its `,c.jsx(t.code,{children:`FocusDirectionActive`}),` and `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` sub-instances.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Reference, raw element, or getter returning the parent container element (or `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS selector for child elements participating in directional focus.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS selector prioritizing the default active element on focus.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — CSS class name applied to the active child element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`control: FunctionOr<boolean | undefined> = true`}),` — Boolean flag or getter controlling whether directional focus is enabled.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FocusDirectionInclude<E>`}),` — Initialized focus direction controller instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — Returns `,c.jsx(t.code,{children:`{ tabindex: 0, ...active.aria, onFocus, onBlur }`}),` when enabled via `,c.jsx(t.code,{children:`is()`}),`, or `,c.jsx(t.code,{children:`{}`}),` when disabled.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`accessors--state`,children:`Accessors & State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Evaluates `,c.jsx(t.code,{children:`control`}),` and returns `,c.jsx(t.code,{children:`true`}),` when directional keyboard navigation is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getActive(): FocusDirectionActive<E>`}),` — Returns the managed `,c.jsx(t.code,{children:`FocusDirectionActive`}),` state instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCoordinates(): FocusDirectionCoordinates<E>`}),` — Returns the managed `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` geometry calculator instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bindsItem(extra?: ConstrBind): ConstrBind`}),` — Merges `,c.jsx(t.code,{children:`extra`}),` properties with `,c.jsx(t.code,{children:`tabindex: extra?.tabindex ?? -1`}),` when enabled, or returns a shallow copy of `,c.jsx(t.code,{children:`extra`}),` when disabled.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`event--lifecycle-handlers`,children:`Event & Lifecycle Handlers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFocus = (): void`}),` — Initializes the default active child element via `,c.jsx(t.code,{children:`active.initDefault()`}),` and starts the container `,c.jsx(t.code,{children:`keydown`}),` listener and reactive `,c.jsx(t.code,{children:`control`}),` watcher when enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBlur = (): void`}),` — Stops the `,c.jsx(t.code,{children:`keydown`}),` listener and `,c.jsx(t.code,{children:`control`}),` watcher, and clears the active element state and CSS classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted = (): void`}),` — Stops the `,c.jsx(t.code,{children:`keydown`}),` listener and `,c.jsx(t.code,{children:`control`}),` watcher, and resets cached active references on component unmount.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionInclude`}),` is registered in `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` `,c.jsx(t.code,{children:`constructorItems`}),` (for example, in `,c.jsx(t.code,{children:`Collage`}),` and `,c.jsx(t.code,{children:`Pagination`}),`) and bound directly to root and item VNodes:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};