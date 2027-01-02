import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/2. Using Palettes`}),`
`,c.jsx(t.h1,{id:`using-palettes`,children:`Using Palettes`}),`
`,c.jsxs(t.p,{children:[`Palette mixins are the primary tool for working with semantic and system colors in DxtUI. They exist to `,c.jsx(t.strong,{children:`automatically support CSS variable routing`}),`, allowing you to dynamically swap out themes and component color palettes on the fly without breaking the original design's contrast ratio.`]}),`
`,c.jsxs(t.p,{children:[`When building components with the design system, instead of using standard `,c.jsx(t.code,{children:`backgroundColor()`}),` functions, you use the specialized palette equivalent:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-button {
  // Applying the system 'primary' color
  @include styles.paletteBackground('--d1-sys-palette-primary');
}
`})}),`
`,c.jsxs(t.p,{children:[`Using the `,c.jsx(t.code,{children:`palette`}),` mixin prefix ensures that the component's color will properly react to any active overrides in the color scheme, such as switching from a blue global structure class to a yellow one.`]}),`
`,c.jsx(t.h2,{id:`available-palette-mixins`,children:`Available Palette Mixins`}),`
`,c.jsxs(t.p,{children:[`Below is the list of key mixins that all operate on this identical principle. As their sole parameter, they accept a `,c.jsx(t.strong,{children:`string representing the name of the system CSS variable`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteColor()`}),` — Sets the text color (`,c.jsx(t.code,{children:`color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteBackground()`}),` — Sets the background fill (`,c.jsx(t.code,{children:`background-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteBorder()`}),` — Sets the border (`,c.jsx(t.code,{children:`border-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteOutline()`}),` — Sets an external outline (`,c.jsx(t.code,{children:`outline-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteFill()`}),` — Sets vector SVG fill regions (`,c.jsx(t.code,{children:`fill`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteStroke()`}),` — Sets vector SVG line strokes (`,c.jsx(t.code,{children:`stroke`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`example-using-multiple-mixins-together`,children:`Example using multiple mixins together:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card-alert {
  // Text will inherit the system error color
  @include styles.paletteColor('--d1-sys-palette-error');
  
  // The background becomes the baseline surface color
  @include styles.paletteBackground('--d1-sys-palette-surface');
  
  // The border will match the system outline configuration
  @include styles.paletteBorder('--d1-sys-palette-outline');
}
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`how-it-works-under-the-hood-routing-architecture`,children:`How it Works Under the Hood (Routing Architecture)`}),`
`,c.jsxs(t.p,{children:[`To fully exploit the potential of `,c.jsx(t.code,{children:`palette`}),` mixins, it helps to understand how the SCSS compiler processes these strings during build-time. The architecture is explicitly designed so you never have to author additional boilerplate CSS for theme overrides.`]}),`
`,c.jsx(t.h3,{id:`step-1-system-variables-and-basic-shade-weights`,children:`Step 1: System Variables and Basic Shade Weights`}),`
`,c.jsxs(t.p,{children:[`First, a configuration registry (`,c.jsx(t.code,{children:`properties.scss`}),`) dictates that a semantic name (like `,c.jsx(t.code,{children:`primary`}),`) mathematically correlates to a specific contrast "weight" for both light and dark modes.`]}),`
`,c.jsxs(t.p,{children:[`For example, the semantic `,c.jsx(t.code,{children:`primary`}),` color in the light theme always translates to a contrast tier of `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`600`})}),`. By default, this tier links to a pure Blue (`,c.jsx(t.code,{children:`--d1-ref-palette-blue-600`}),`).`]}),`
`,c.jsx(t.h3,{id:`step-2-mixin-compilation`,children:`Step 2: Mixin Compilation`}),`
`,c.jsxs(t.p,{children:[`When you invoke `,c.jsx(t.code,{children:`paletteBackground('--d1-sys-palette-primary')`}),`, the SCSS preprocessor intercepts this string and checks it against the registry layer.`]}),`
`,c.jsxs(t.p,{children:[`Rather than returning a flat blue color hex, the compiler yields a `,c.jsx(t.strong,{children:`smart cascading CSS variable pointer`}),` that intrinsically locks your background to the `,c.jsx(t.code,{children:`600`}),` "basic" intensity:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`/* A simplified look at the generated CSS output: */
background-color: var(--d1-palette-basic600, var(--d1-sys-palette-primary));
`})}),`
`,c.jsx(t.h3,{id:`step-3-changing-the-palette-via-html-dom`,children:`Step 3: Changing the Palette via HTML (DOM)`}),`
`,c.jsx(t.p,{children:`Let's imagine you wrap this component inside an HTML container designated with a completely different palette class:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<div class="d1-palette--yellow">
  <button class="my-button">Click Me</button>
</div>
`})}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`.d1-palette--yellow`}),` class locally intercepts the generic baseline variable `,c.jsx(t.code,{children:`--d1-palette-basic600`}),`. Suddenly, `,c.jsx(t.code,{children:`basic600`}),` is repointed structurally to output a tier-600 Yellow (`,c.jsx(t.code,{children:`--d1-ref-palette-yellow-600`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Because your button was already anchored to `,c.jsx(t.code,{children:`basic600`}),` dynamically via the `,c.jsx(t.code,{children:`paletteBackgroundColor`}),` mixin, the element's actual surface color swaps immediately to Yellow.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`The Major Benefit:`}),`
The actual weight intensity strictly remains at `,c.jsx(t.code,{children:`600`}),`. This signifies that the mathematical contrast ratio remaining between white button text and its background stays perfect and entirely legible. The developer writes absolutely zero CSS exception rules (like `,c.jsx(t.code,{children:`.d1-palette--yellow .my-button { ... }`}),`) to manually "re-theme" components—everything behaves entirely autonomously based on native routing.`]}),`
`,c.jsx(t.h2,{id:`difference-between-base-mixins-and-palettes`,children:`Difference Between Base Mixins and Palettes`}),`
`,c.jsx(t.p,{children:`It is important to understand the fundamental difference in their logic:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Base Mixins (`,c.jsx(t.code,{children:`backgroundColor`}),`, `,c.jsx(t.code,{children:`color`}),`, etc.)`]}),`
These accept a `,c.jsx(t.strong,{children:`specific value`}),` (HEX, RGB, or the result of a `,c.jsx(t.code,{children:`getColor`}),` function). These mixins set the color "as is". While they support system opacity, the color itself remains static. If you pass a blue color via `,c.jsx(t.code,{children:`getColor('primary')`}),`, it will stay blue even if you add a yellow palette class to the parent.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Palette Mixins (`,c.jsx(t.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(t.code,{children:`paletteColor`}),`, etc.)`]}),`
These accept a `,c.jsx(t.strong,{children:`string key`}),` (the name of a system variable, e.g., `,c.jsx(t.code,{children:`'--d1-sys-palette-primary'`}),`). These mixins do not set the color directly; instead, they create a `,c.jsx(t.strong,{children:`dynamic route`}),` to palette variables (the `,c.jsx(t.code,{children:`basic`}),` level). This is precisely what allows the component to instantly "re-color" itself when the palette class is changed in the DOM, while maintaining the required contrast level.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};