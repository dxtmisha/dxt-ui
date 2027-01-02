import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/# About the Library`}),`
`,c.jsx(t.h1,{id:`dxtmishamedia`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`@dxtmisha/media`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/media`}),` is a lightweight, zero-dependency media resource and dataset package for the DXT UI design system and modern web applications. It delivers comprehensive file format classification, social network metadata, country flag vectors, and ISO 3166-1 geographic datasets in a modular, tree-shakeable structure.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.p,{children:`Install the package via npm:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/media
`})}),`
`,c.jsx(t.h2,{id:`why-this-library`,children:`Why this library?`}),`
`,c.jsx(t.p,{children:`Modern web applications frequently handle files, social profiles, and international user data (phone codes, country pickers, flag icons). Maintaining separate asset folders, hardcoding MIME types, or manually managing SVG sets across multiple projects leads to inconsistency and code duplication.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/media`}),` consolidates these assets and utilities into a unified, high-performance library:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero external runtime dependencies`}),` — pure data, optimized SVGs, and lightweight TypeScript classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tree-shakeable subpath exports`}),` — import only the files, flags, or social icons you need without bundling unused assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Framework-agnostic & SSR-safe`}),` — works seamlessly with Vue 3, Nuxt, React, Vite, Node.js, and vanilla TypeScript.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`core-capabilities`,children:`Core Capabilities`}),`
`,c.jsx(t.h3,{id:`1-file-classification--vector-icons`,children:`1. File Classification & Vector Icons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaFile`})}),` — parses URLs, file paths, file extensions, and browser `,c.jsx(t.code,{children:`File`}),` objects. Extracts clean base names, determines extensions, classifies files into high-level categories (images, videos, documents, archives), and resolves vector SVG icons.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaFiles`})}),` — static metadata registry providing catalog lookups across 85+ file extensions, MIME type matching, and category-level neutral icons.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaFileIcon`})}),` — centralized registry for adding custom SVG icons and overriding default file icons globally.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`fileIcons`}),` & `,c.jsx(t.code,{children:`registerFileIcons`})]}),` — access the full vector catalog dictionary via `,c.jsx(t.code,{children:`fileIcons`}),` or register all default icons into `,c.jsx(t.code,{children:`MediaFileIcon`}),` in one call via `,c.jsx(t.code,{children:`registerFileIcons`}),` from `,c.jsx(t.code,{children:`@dxtmisha/media/files`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-social-networks--profile-urls`,children:`2. Social Networks & Profile URLs`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaSocial`})}),` — configuration and profile URL generation for 35+ global and regional social networks (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL & Handle Helpers`}),` — canonical URL construction (`,c.jsx(t.code,{children:`getUrl`}),`) and safe username extraction (`,c.jsx(t.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`socialIcons`}),` & `,c.jsx(t.code,{children:`registerSocialIcons`})]}),` — access the complete brand vector dictionary via `,c.jsx(t.code,{children:`socialIcons`}),` or initialize the `,c.jsx(t.code,{children:`MediaSocial`}),` registry with all platforms via `,c.jsx(t.code,{children:`registerSocialIcons`}),` from `,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-country-flags--geographic-datasets`,children:`3. Country Flags & Geographic Datasets`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`250+ Country Flags`}),` — individual vector SVG flags for all ISO 3166-1 alpha-2 territories via `,c.jsx(t.code,{children:`@dxtmisha/media/flags`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`High-Performance WebP Sprite`}),` — combined raster sprite (`,c.jsx(t.code,{children:`flags.webp`}),`) and accompanying CSS styles (`,c.jsx(t.code,{children:`style.css`}),`) for minimal network overhead in high-density flag lists.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Geographical Metadata (`,c.jsx(t.code,{children:`geo.json`}),`)`]}),` — country names, ISO alpha-2/alpha-3 codes, international dial codes, phone input masks, and timezones.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`subpath-exports`,children:`Subpath Exports`}),`
`,c.jsx(t.p,{children:`The package provides organized subpath exports to optimize bundle sizes:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Primary library entry point (classes, catalogs, geo data)
import { MediaFile, MediaFiles, MediaSocial, geo } from '@dxtmisha/media'

// File icons dictionary & registration
import { fileIcons, registerFileIcons } from '@dxtmisha/media/files'

// Direct country flag SVGs
import { UsSvg, VnSvg, DeSvg } from '@dxtmisha/media/flags'

// Social network icons dictionary & registration
import { socialIcons, registerSocialIcons } from '@dxtmisha/media/socials'
`})}),`
`,c.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Dependencies`}),` — completely self-contained with no third-party runtime overhead.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Typing`}),` — exhaustive TypeScript declarations, enums (`,c.jsx(t.code,{children:`MediaFileCategory`}),`, `,c.jsx(t.code,{children:`MediaFileGroup`}),`, `,c.jsx(t.code,{children:`InputSocialType`}),`), and interfaces.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Performance First`}),` — supports granular imports to ensure only required assets enter your production bundle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Ready`}),` — isomorphic design runs predictably in client and server environments.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};