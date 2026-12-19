import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/color/2. Using Palettes`}),`
`,c.jsx(n.h1,{id:`using-palettes`,children:`Using Palettes`}),`
`,c.jsxs(n.p,{children:[`Palette mixins are the primary tool for working with semantic and system colors in DxtUI. They exist to `,c.jsx(n.strong,{children:`automatically support CSS variable routing`}),`, allowing you to dynamically swap out themes and component color palettes on the fly without breaking the original design's contrast ratio.`]}),`
`,c.jsxs(n.p,{children:[`When building components with the design system, instead of using standard `,c.jsx(n.code,{children:`backgroundColor()`}),` functions, you use the specialized palette equivalent:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-button {
  // Applying the system 'primary' color
  @include styles.paletteBackgroundColor('--d1-sys-palette-primary');
}
`})}),`
`,c.jsxs(n.p,{children:[`Using the `,c.jsx(n.code,{children:`palette`}),` mixin prefix ensures that the component's color will properly react to any active overrides in the color scheme, such as switching from a blue global structure class to a yellow one.`]}),`
`,c.jsx(n.h2,{id:`available-palette-mixins`,children:`Available Palette Mixins`}),`
`,c.jsxs(n.p,{children:[`Below is the list of key mixins that all operate on this identical principle. As their sole parameter, they accept a `,c.jsx(n.strong,{children:`string representing the name of the system CSS variable`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteColor()`}),` — Sets the text color (`,c.jsx(n.code,{children:`color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteBackgroundColor()`}),` — Sets the background fill (`,c.jsx(n.code,{children:`background-color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteBorderColor()`}),` — Sets the border (`,c.jsx(n.code,{children:`border-color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteOutlineColor()`}),` — Sets an external outline (`,c.jsx(n.code,{children:`outline-color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteFill()`}),` — Sets vector SVG fill regions (`,c.jsx(n.code,{children:`fill`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteStroke()`}),` — Sets vector SVG line strokes (`,c.jsx(n.code,{children:`stroke`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`example-using-multiple-mixins-together`,children:`Example using multiple mixins together:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card-alert {
  // Text will inherit the system error color
  @include styles.paletteColor('--d1-sys-palette-error');
  
  // The background becomes the baseline surface color
  @include styles.paletteBackgroundColor('--d1-sys-palette-surface');
  
  // The border will match the system outline configuration
  @include styles.paletteBorderColor('--d1-sys-palette-outline');
}
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`how-it-works-under-the-hood-routing-architecture`,children:`How it Works Under the Hood (Routing Architecture)`}),`
`,c.jsxs(n.p,{children:[`To fully exploit the potential of `,c.jsx(n.code,{children:`palette`}),` mixins, it helps to understand how the SCSS compiler processes these strings during build-time. The architecture is explicitly designed so you never have to author additional boilerplate CSS for theme overrides.`]}),`
`,c.jsx(n.h3,{id:`step-1-system-variables-and-basic-shade-weights`,children:`Step 1: System Variables and Basic Shade Weights`}),`
`,c.jsxs(n.p,{children:[`First, a configuration registry (`,c.jsx(n.code,{children:`properties.scss`}),`) dictates that a semantic name (like `,c.jsx(n.code,{children:`primary`}),`) mathematically correlates to a specific contrast "weight" for both light and dark modes.`]}),`
`,c.jsxs(n.p,{children:[`For example, the semantic `,c.jsx(n.code,{children:`primary`}),` color in the light theme always translates to a contrast tier of `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`600`})}),`. By default, this tier links to a pure Blue (`,c.jsx(n.code,{children:`--d1-ref-palette-blue-600`}),`).`]}),`
`,c.jsx(n.h3,{id:`step-2-mixin-compilation`,children:`Step 2: Mixin Compilation`}),`
`,c.jsxs(n.p,{children:[`When you invoke `,c.jsx(n.code,{children:`paletteBackgroundColor('--d1-sys-palette-primary')`}),`, the SCSS preprocessor intercepts this string and checks it against the registry layer.`]}),`
`,c.jsxs(n.p,{children:[`Rather than returning a flat blue color hex, the compiler yields a `,c.jsx(n.strong,{children:`smart cascading CSS variable pointer`}),` that intrinsically locks your background to the `,c.jsx(n.code,{children:`600`}),` "basic" intensity:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`/* A simplified look at the generated CSS output: */
background-color: var(--d1-palette-basic600, var(--d1-sys-palette-primary));
`})}),`
`,c.jsx(n.h3,{id:`step-3-changing-the-palette-via-html-dom`,children:`Step 3: Changing the Palette via HTML (DOM)`}),`
`,c.jsx(n.p,{children:`Let's imagine you wrap this component inside an HTML container designated with a completely different palette class:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<div class="d1-palette--yellow">
  <button class="my-button">Click Me</button>
</div>
`})}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`.d1-palette--yellow`}),` class locally intercepts the generic baseline variable `,c.jsx(n.code,{children:`--d1-palette-basic600`}),`. Suddenly, `,c.jsx(n.code,{children:`basic600`}),` is repointed structurally to output a tier-600 Yellow (`,c.jsx(n.code,{children:`--d1-ref-palette-yellow-600`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Because your button was already anchored to `,c.jsx(n.code,{children:`basic600`}),` dynamically via the `,c.jsx(n.code,{children:`paletteBackgroundColor`}),` mixin, the element's actual surface color swaps immediately to Yellow.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`The Major Benefit:`}),`
The actual weight intensity strictly remains at `,c.jsx(n.code,{children:`600`}),`. This signifies that the mathematical contrast ratio remaining between white button text and its background stays perfect and entirely legible. The developer writes absolutely zero CSS exception rules (like `,c.jsx(n.code,{children:`.d1-palette--yellow .my-button { ... }`}),`) to manually "re-theme" components—everything behaves entirely autonomously based on native routing.`]}),`
`,c.jsx(n.h2,{id:`difference-between-base-mixins-and-palettes`,children:`Difference Between Base Mixins and Palettes`}),`
`,c.jsx(n.p,{children:`It is important to understand the fundamental difference in their logic:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Base Mixins (`,c.jsx(n.code,{children:`backgroundColor`}),`, `,c.jsx(n.code,{children:`color`}),`, etc.)`]}),`
These accept a `,c.jsx(n.strong,{children:`specific value`}),` (HEX, RGB, or the result of a `,c.jsx(n.code,{children:`getColor`}),` function). These mixins set the color "as is". While they support system opacity, the color itself remains static. If you pass a blue color via `,c.jsx(n.code,{children:`getColor('primary')`}),`, it will stay blue even if you add a yellow palette class to the parent.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Palette Mixins (`,c.jsx(n.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(n.code,{children:`paletteColor`}),`, etc.)`]}),`
These accept a `,c.jsx(n.strong,{children:`string key`}),` (the name of a system variable, e.g., `,c.jsx(n.code,{children:`'--d1-sys-palette-primary'`}),`). These mixins do not set the color directly; instead, they create a `,c.jsx(n.strong,{children:`dynamic route`}),` to palette variables (the `,c.jsx(n.code,{children:`basic`}),` level). This is precisely what allows the component to instantly "re-color" itself when the palette class is changed in the DOM, while maintaining the required contrast level.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};