import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsFile - File Storage Operations (Static)`}),`
`,c.jsx(n.h1,{id:`cmsfile-class`,children:`CmsFile Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsFile`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for managing file operations (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`remove`}),`) with pluggable external storage providers (such as S3, Cloudflare R2, or local disk storage). Unlike `,c.jsx(n.code,{children:`CmsPassword`}),`, it has no built-in storage backend: when listeners are not configured via `,c.jsx(n.code,{children:`CmsFile.init()`}),`, all methods perform no side effects and safely return empty values (`,c.jsx(n.code,{children:`undefined`}),` or `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe No-Op Defaults`}),` — returns `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`) or `,c.jsx(n.code,{children:`false`}),` (`,c.jsx(n.code,{children:`remove`}),`) without errors when external listeners are not registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pluggable External Providers (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — allows configuring upload, removal, and URL resolution callbacks independently via `,c.jsx(n.code,{children:`CmsFile.init(addListener, removeListener, getListener)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optional Logical Grouping`}),` — normalizes an optional `,c.jsx(n.code,{children:`group`}),` identifier (such as `,c.jsx(n.code,{children:`'user:avatar'`}),`) by trimming whitespace and turning blank/`,c.jsx(n.code,{children:`null`}),` values into `,c.jsx(n.code,{children:`undefined`}),` before passing it to listeners.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Empty Boundary Protection`}),` — skips calling listeners for `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`''`}),` file arguments while preserving `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, and descriptor objects, and normalizes empty/null return strings to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(n.h4,{id:`cmsfileinit`,children:c.jsx(n.code,{children:`CmsFile.init`})}),`
`,c.jsxs(n.p,{children:[`Registers optional external listeners for adding, removing, and resolving files. Passing `,c.jsx(n.code,{children:`undefined`}),` for any listener leaves that operation inactive (no-op).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addListener?: CmsFileAddListener`}),` — Custom synchronous or asynchronous handler for adding or uploading files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeListener?: CmsFileRemoveListener`}),` — Custom synchronous or asynchronous handler for removing files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListener?: CmsFileGetListener`}),` — Custom synchronous or asynchronous handler for resolving file URLs or identifiers.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`typeof CmsFile`}),` — The `,c.jsx(n.code,{children:`CmsFile`}),` class constructor for optional call chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.init(
  async (file, group) => storage.upload(file, { group }),
  async (file, group) => storage.delete(file, { group }),
  async (file, group) => storage.getPublicUrl(file, { group })
)
`})}),`
`,c.jsx(n.h4,{id:`cmsfilereset`,children:c.jsx(n.code,{children:`CmsFile.reset`})}),`
`,c.jsx(n.p,{children:`Resets all custom file listeners back to the inactive no-op state.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.reset()
`})}),`
`,c.jsx(n.h3,{id:`file-operations`,children:`File Operations`}),`
`,c.jsx(n.h4,{id:`cmsfileget`,children:c.jsx(n.code,{children:`CmsFile.get`})}),`
`,c.jsxs(n.p,{children:[`Resolves a file URL or identifier via the configured `,c.jsx(n.code,{children:`getListener`}),`. Returns `,c.jsx(n.code,{children:`undefined`}),` when no listener is configured or the `,c.jsx(n.code,{children:`file`}),` argument is empty (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — File identifier, path, or descriptor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical file group (for example, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — Resolved non-empty file URL/identifier, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const avatarUrl = await CmsFile.get('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`cmsfileadd`,children:c.jsx(n.code,{children:`CmsFile.add`})}),`
`,c.jsxs(n.p,{children:[`Uploads or saves a file via the configured `,c.jsx(n.code,{children:`addListener`}),` with an optional group identifier (such as `,c.jsx(n.code,{children:`'user:avatar'`}),`). Does nothing and returns `,c.jsx(n.code,{children:`undefined`}),` when no listener is configured or the `,c.jsx(n.code,{children:`file`}),` input is empty (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — File payload (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, binary buffer, path/string, or descriptor object).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical file group (for example, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — Stored non-empty file URL/identifier, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const storedPath = await CmsFile.add(avatarBlob, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`cmsfileremove`,children:c.jsx(n.code,{children:`CmsFile.remove`})}),`
`,c.jsxs(n.p,{children:[`Removes a stored file via the configured `,c.jsx(n.code,{children:`removeListener`}),`. Does nothing and returns `,c.jsx(n.code,{children:`false`}),` when no listener is configured or the `,c.jsx(n.code,{children:`file`}),` argument is empty (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — File identifier, path, or descriptor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical file group (for example, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if removal succeeded (or if `,c.jsx(n.code,{children:`removeListener`}),` returned `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`void`}),`), otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const isRemoved = await CmsFile.remove('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsfilevalue`,children:c.jsx(n.code,{children:`CmsFileValue`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>`}),` — Supported file input payload for `,c.jsx(n.code,{children:`CmsFile.add`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileaddlistener`,children:c.jsx(n.code,{children:`CmsFileAddListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: CmsFileValue, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Custom callback signature for uploading or saving a file.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfilegetlistener`,children:c.jsx(n.code,{children:`CmsFileGetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: unknown, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Custom callback signature for resolving a file URL or path.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileremovelistener`,children:c.jsx(n.code,{children:`CmsFileRemoveListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: unknown, group?: string) => Promise<boolean | null | void> | boolean | null | void`}),` — Custom callback signature for deleting a stored file.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};