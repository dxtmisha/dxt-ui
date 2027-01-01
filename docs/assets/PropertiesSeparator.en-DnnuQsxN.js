import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesSeparator - Property Splitting`}),`
`,c.jsx(n.h1,{id:`propertiesseparator-class`,children:`PropertiesSeparator Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesSeparator`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesSeparator`}),` class is designed to automatically transform a flat structure of tokens with composite names (using separators) into a hierarchical structure of nested objects. This allows for logical property organization, such as turning `,c.jsx(n.code,{children:`button.primary.background`}),` into `,c.jsx(n.code,{children:`{ button: { primary: { background: ... } } }`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Nesting`}),` — transforms flat keys with separators (default is `,c.jsx(n.code,{children:`.`}),`) into nested objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Processing`}),` — supports unlimited nesting depth (with an optional limit via configuration).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Merging`}),` — correctly merges new sub-properties with existing objects using recursive replacement.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Name Cleaning`}),` — automatically removes technical prefixes and suffixes (e.g., separator basic names) before processing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class provides static methods, so it does not need to be initialized via `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Using static methods
const results = PropertiesSeparator.to(rawProperties)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`is`,children:c.jsx(n.code,{children:`is`})}),`
`,c.jsxs(n.p,{children:[`A static method to quickly check if the provided property list contains any keys that require splitting. It scans the top level (and nested levels up to the `,c.jsx(n.code,{children:`limit`}),`) for separator characters in the names.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — the list of properties to analyze.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — the maximum depth of the check (default is taken from `,c.jsx(n.code,{children:`PropertiesConfig`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if at least one key contains a separator.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const needsSplitting = PropertiesSeparator.is(myProperties);
// Result: true if keys like "color.blue.50" exist
`})}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsx(n.p,{children:`A static method that performs the actual transformation of a flat property list into a nested structure. The method recursively traverses all elements and, if it finds a key with a separator, "wraps" the property into a chain of nested objects according to the name segments.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — the list of properties to transform.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — a new property list with a hierarchical structure.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nestedProperties = PropertiesSeparator.to({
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
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-name-splitting-mechanism`,children:`The Name Splitting Mechanism`}),`
`,c.jsxs(n.p,{children:[`The transformation process in `,c.jsx(n.code,{children:`PropertiesSeparator`}),` involves several steps:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Separator Detection`}),`: The `,c.jsx(n.code,{children:`to`}),` method checks each property name via `,c.jsx(n.code,{children:`PropertiesKeys.isSeparator`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Segmentation`}),`: If a separator is found, the name is split into parts (e.g., `,c.jsx(n.code,{children:`a.b.c`}),` -> `,c.jsx(n.code,{children:`['a', 'b', 'c']`}),`). Technical characters are removed beforehand via `,c.jsx(n.code,{children:`removeBasicName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Wrapping`}),`: The `,c.jsx(n.code,{children:`wrap`}),` method recursively creates nested `,c.jsx(n.code,{children:`value`}),` objects, placing the original property element at the deepest level. Intermediate objects are marked with `,c.jsx(n.code,{children:`__wrap: true`}),` to indicate their structural nature.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Merging`}),`: The resulting "branch" is merged with the main `,c.jsx(n.code,{children:`data`}),` object via `,c.jsx(n.code,{children:`replaceRecursive`}),`, allowing multiple properties with the same base (e.g., `,c.jsx(n.code,{children:`blue.50`}),` and `,c.jsx(n.code,{children:`blue.100`}),`) to correctly aggregate under a single `,c.jsx(n.code,{children:`blue`}),` object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`grouping-palette-colors`,children:`Grouping Palette Colors`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const flatPalette = {
  'blue.50': { value: '#eef' },
  'blue.100': { value: '#ccf' }
}

const tree = PropertiesSeparator.to(flatPalette)
// Properties are now grouped in the tree.blue.value object
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};