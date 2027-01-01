import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesSeparator - Property Splitting`}),`
`,c.jsx(t.h1,{id:`propertiesseparator-class`,children:`PropertiesSeparator Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesSeparator`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesSeparator`}),` class is designed to automatically transform a flat structure of tokens with composite names (using separators) into a hierarchical structure of nested objects. This allows for logical property organization, such as turning `,c.jsx(t.code,{children:`button.primary.background`}),` into `,c.jsx(t.code,{children:`{ button: { primary: { background: ... } } }`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Nesting`}),` — transforms flat keys with separators (default is `,c.jsx(t.code,{children:`.`}),`) into nested objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Processing`}),` — supports unlimited nesting depth (with an optional limit via configuration).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Merging`}),` — correctly merges new sub-properties with existing objects using recursive replacement.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name Cleaning`}),` — automatically removes technical prefixes and suffixes (e.g., separator basic names) before processing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class provides static methods, so it does not need to be initialized via `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Using static methods
const results = PropertiesSeparator.to(rawProperties)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`is`,children:c.jsx(t.code,{children:`is`})}),`
`,c.jsxs(t.p,{children:[`A static method to quickly check if the provided property list contains any keys that require splitting. It scans the top level (and nested levels up to the `,c.jsx(t.code,{children:`limit`}),`) for separator characters in the names.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — the list of properties to analyze.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit: number`}),` — the maximum depth of the check (default is taken from `,c.jsx(t.code,{children:`PropertiesConfig`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if at least one key contains a separator.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const needsSplitting = PropertiesSeparator.is(myProperties);
// Result: true if keys like "color.blue.50" exist
`})}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsx(t.p,{children:`A static method that performs the actual transformation of a flat property list into a nested structure. The method recursively traverses all elements and, if it finds a key with a separator, "wraps" the property into a chain of nested objects according to the name segments.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — the list of properties to transform.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — a new property list with a hierarchical structure.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nestedProperties = PropertiesSeparator.to({
  'palette.blue.50': { value: '#e3f2fd' }
});
/* Result:
{
  palette: {
    value: {
      blue: {
        value: {
          '50': { value: '#e3f2fd', __wrap: true }
        }
      }
    }
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-name-splitting-mechanism`,children:`The Name Splitting Mechanism`}),`
`,c.jsxs(t.p,{children:[`The transformation process in `,c.jsx(t.code,{children:`PropertiesSeparator`}),` involves several steps:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Separator Detection`}),`: The `,c.jsx(t.code,{children:`to`}),` method checks each property name via `,c.jsx(t.code,{children:`PropertiesKeys.isSeparator`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Segmentation`}),`: If a separator is found, the name is split into parts (e.g., `,c.jsx(t.code,{children:`a.b.c`}),` -> `,c.jsx(t.code,{children:`['a', 'b', 'c']`}),`). Technical characters are removed beforehand via `,c.jsx(t.code,{children:`removeBasicName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Wrapping`}),`: The `,c.jsx(t.code,{children:`wrap`}),` method recursively creates nested `,c.jsx(t.code,{children:`value`}),` objects, placing the original property element at the deepest level. Intermediate objects are marked with `,c.jsx(t.code,{children:`__wrap: true`}),` to indicate their structural nature.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Merging`}),`: The resulting "branch" is merged with the main `,c.jsx(t.code,{children:`data`}),` object via `,c.jsx(t.code,{children:`replaceRecursive`}),`, allowing multiple properties with the same base (e.g., `,c.jsx(t.code,{children:`blue.50`}),` and `,c.jsx(t.code,{children:`blue.100`}),`) to correctly aggregate under a single `,c.jsx(t.code,{children:`blue`}),` object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`grouping-palette-colors`,children:`Grouping Palette Colors`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const flatPalette = {
  'blue.50': { value: '#eef' },
  'blue.100': { value: '#ccf' }
}

const tree = PropertiesSeparator.to(flatPalette)
// Properties are now grouped in the tree.blue.value object
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};