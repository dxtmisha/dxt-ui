import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/1. Basic Properties Usage`}),`
`,c.jsx(t.h1,{id:`usage-of-base-properties`,children:`Usage of Base Properties`}),`
`,c.jsxs(t.p,{children:[`Base property mixins are your primary tool for applying colors to UI components. Instead of writing a typical CSS property like `,c.jsx(t.code,{children:`color: black;`}),`, you invoke:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-text {
  @include styles.color(#000000);
}
`})}),`
`,c.jsx(t.p,{children:`This approach ensures that the color is correctly decomposed into RGB channels, and the necessary system opacity variables are created and applied for the component.`}),`
`,c.jsx(t.h2,{id:`available-base-mixins`,children:`Available Base Mixins`}),`
`,c.jsx(t.p,{children:`Key mixins operating on the identical principle. All of these mixins accept the common parameters (color value and opacity) detailed below:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`color()`}),` — for text color (`,c.jsx(t.code,{children:`color`}),`). System variable: `,c.jsx(t.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`backgroundColor()`}),` — for background color (`,c.jsx(t.code,{children:`background-color`}),`). System variable: `,c.jsx(t.code,{children:`--sys-background`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`borderColor()`}),` — for border outlines (`,c.jsx(t.code,{children:`border-color`}),`). System variable: `,c.jsx(t.code,{children:`--sys-border`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outlineColor()`}),` — for outer outline color (`,c.jsx(t.code,{children:`outline-color`}),`). System variable: `,c.jsx(t.code,{children:`--sys-outline`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fill()`}),` — for vector element fills (`,c.jsx(t.code,{children:`fill`}),`). System variable: `,c.jsx(t.code,{children:`--sys-fill`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stroke()`}),` — for vector element strokes (`,c.jsx(t.code,{children:`stroke`}),`). System variable: `,c.jsx(t.code,{children:`--sys-stroke`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gradient()`}),` — for a solid color applied to properties expecting an image (`,c.jsx(t.code,{children:`background-image`}),`). System variable: `,c.jsx(t.code,{children:`--sys-gradient`}),`.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`the-color-parameter`,children:[`The `,c.jsx(t.code,{children:`$color`}),` Parameter`]}),`
`,c.jsx(t.p,{children:`All of these mixins accept a color as the first parameter, which can be one of three types:`}),`
`,c.jsx(t.h4,{id:`1-explicit-color-hex-rgb-or-css-variable`,children:`1. Explicit Color (HEX, RGB, or CSS Variable)`}),`
`,c.jsxs(t.p,{children:[`Most often, you will pass a color from our design system using the `,c.jsx(t.code,{children:`styles.getColor('color-name')`}),` function, basic HEX values, or a custom CSS variable `,c.jsx(t.code,{children:`var(--my-color)`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  @include styles.backgroundColor(styles.getColor('surface'));
  @include styles.color(#333333);
}
`})}),`
`,c.jsxs(t.h4,{id:`2-special-value-as-color`,children:[`2. Special Value `,c.jsx(t.code,{children:`'as-color'`})]}),`
`,c.jsxs(t.p,{children:[`What if you need the border, outline, or background color to exactly match the current system text color (`,c.jsx(t.code,{children:`--sys-color`}),`)? You can pass the string `,c.jsx(t.code,{children:`'as-color'`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button-outline {
  // Text becomes blue
  @include styles.color(styles.getColor('primary'));
  
  // The border automatically picks up the blue color from --sys-color
  @include styles.borderColor('as-color');
}
`})}),`
`,c.jsxs(t.p,{children:[`This is a powerful tool for creating components that change their entire color scheme (text + border + icons) simply by modifying the `,c.jsx(t.code,{children:`--sys-color`}),` variable.`]}),`
`,c.jsxs(t.h4,{id:`3-special-value-init`,children:[`3. Special Value `,c.jsx(t.code,{children:`'init'`})]}),`
`,c.jsxs(t.p,{children:[`Passing `,c.jsx(t.code,{children:`'init'`}),` is used when you need to `,c.jsx(t.strong,{children:`force update`}),` the property without changing the base color. For example, if the opacity (`,c.jsx(t.code,{children:`--sys-color-opacity`}),`) was changed directly via CSS, and you want the browser to reapply the `,c.jsx(t.code,{children:`color`}),` property:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.text-reset {
  @include styles.color('init');
}
`})}),`
`,c.jsxs(t.h3,{id:`opacity-management-opacity`,children:[`Opacity Management (`,c.jsx(t.code,{children:`$opacity`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The second parameter of the mixins is `,c.jsx(t.code,{children:`$opacity`}),`. It allows you to control the initial opacity of the element.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.text-faded {
  // Text with 50% opacity
  @include styles.color(#000000, 0.5);
}
`})}),`
`,c.jsxs(t.p,{children:[`If you pass `,c.jsx(t.code,{children:`null`}),` (or pass nothing), the opacity defaults to the standard stored in the system variable.
You can also pass a CSS variable if the opacity needs to change dynamically:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.dynamic-fade {
  @include styles.backgroundColor(#ff0000, var(--custom-opacity));
}
`})}),`
`,c.jsxs(t.h2,{id:`working-with-local-variables-colorsys`,children:[`Working with Local Variables: `,c.jsx(t.code,{children:`colorSys`})]}),`
`,c.jsxs(t.p,{children:[`Sometimes you need to store a color in a variable without immediately applying it to a property (e.g., to pass the color down to a child component). For this, use the `,c.jsx(t.code,{children:`colorSys`}),` mixin:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.parent {
  // Sets --sys-color and --sys-color-opacity: 0.8
  @include styles.colorSys('color', #ff0000, 0.8);
}
`})}),`
`,c.jsxs(t.p,{children:[`The first parameter is a "property name", which becomes the suffix in the `,c.jsx(t.code,{children:`--sys-[name]`}),` variable. This color can then be applied in child nodes using `,c.jsx(t.code,{children:`color('init')`}),` or read into CSS as `,c.jsx(t.code,{children:`rgba(var(--sys-color), 1)`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};