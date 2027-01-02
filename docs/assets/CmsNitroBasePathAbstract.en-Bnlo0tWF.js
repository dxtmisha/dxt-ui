import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Classes/CmsNitroBasePathAbstract - Base Path Configuration Abstract Class`}),`
`,c.jsx(t.h1,{id:`cmsnitrobasepathabstract-class`,children:`CmsNitroBasePathAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),` that centralizes `,c.jsx(t.code,{children:`basePath`}),` and `,c.jsx(t.code,{children:`displayBasePath`}),` normalization and storage for Nitro CMS builders and Vite plugins (such as `,c.jsx(t.code,{children:`CmsNitroRouter`}),` and `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Source of Normalization`}),` — delegates `,c.jsx(t.code,{children:`basePath`}),` cleanup (`,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, blank strings, duplicate slashes, trailing slashes) to `,c.jsx(t.code,{children:`resolveCmsBasePath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Route & Display Separation`}),` — stores `,c.jsx(t.code,{children:`basePath`}),` (`,c.jsx(t.code,{children:`''`}),` for root `,c.jsx(t.code,{children:`'/'`}),` so `,c.jsx(t.code,{children:"`${basePath}/**`"}),` avoids double slashes) alongside `,c.jsx(t.code,{children:`displayBasePath`}),` (`,c.jsx(t.code,{children:`'/'`}),` for root `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Immutable Instance State`}),` — exposes `,c.jsx(t.code,{children:`protected readonly`}),` fields for subclasses and read-only getters without mutating caller options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new Subclass(options?: CmsNitroBasePathConfig)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroBasePathConfig`}),` — Configuration object with an optional `,c.jsx(t.code,{children:`basePath`}),` prefix (`,c.jsx(t.code,{children:`basePath?: string | null`}),`, defaults to `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — Returns the normalized base URL path prefix used for route registration and mounting (`,c.jsx(t.code,{children:`''`}),` when configured as `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — Returns the display base URL path (`,c.jsx(t.code,{children:`'/'`}),` when configured as `,c.jsx(t.code,{children:`'/'`}),`, otherwise identical to `,c.jsx(t.code,{children:`getBasePath()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroBasePathAbstract } from '@dxtmisha/cms-nitro'

class CustomCmsPlugin extends CmsNitroBasePathAbstract {
  getCatchAllRoute(): string {
    return \`\${this.basePath}/**\`
  }
}

const plugin = new CustomCmsPlugin({ basePath: 'v1/cms/' })
plugin.getBasePath() // '/v1/cms'
plugin.getDisplayBasePath() // '/v1/cms'
plugin.getCatchAllRoute() // '/v1/cms/**'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};