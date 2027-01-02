import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsFile - File Storage Operations (Static)`}),`
`,c.jsx(t.h1,{id:`cmsfile-class`,children:`CmsFile Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsFile`}),` class is a `,c.jsx(t.strong,{children:`Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for managing file operations (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`remove`}),`) with pluggable external storage providers (such as S3, Cloudflare R2, or local disk storage). Unlike `,c.jsx(t.code,{children:`CmsPassword`}),`, it has no built-in storage backend: when listeners are not configured via `,c.jsx(t.code,{children:`CmsFile.init()`}),`, all methods perform no side effects and safely return empty values (`,c.jsx(t.code,{children:`undefined`}),` or `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe No-Op Defaults`}),` — returns `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`) or `,c.jsx(t.code,{children:`false`}),` (`,c.jsx(t.code,{children:`remove`}),`) without errors when external listeners are not registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pluggable External Providers (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — allows configuring upload, removal, and URL resolution callbacks independently via `,c.jsx(t.code,{children:`CmsFile.init(addListener, removeListener, getListener)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optional Logical Grouping`}),` — normalizes an optional `,c.jsx(t.code,{children:`group`}),` identifier (such as `,c.jsx(t.code,{children:`'user:avatar'`}),`) by trimming whitespace and turning blank/`,c.jsx(t.code,{children:`null`}),` values into `,c.jsx(t.code,{children:`undefined`}),` before passing it to listeners.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Empty Boundary Protection`}),` — skips calling listeners for `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`''`}),` file arguments while preserving `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, and descriptor objects, and normalizes empty/null return strings to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(t.h4,{id:`cmsfileinit`,children:c.jsx(t.code,{children:`CmsFile.init`})}),`
`,c.jsxs(t.p,{children:[`Registers optional external listeners for adding, removing, and resolving files. Passing `,c.jsx(t.code,{children:`undefined`}),` for any listener leaves that operation inactive (no-op).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addListener?: CmsFileAddListener`}),` — Custom synchronous or asynchronous handler for adding or uploading files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeListener?: CmsFileRemoveListener`}),` — Custom synchronous or asynchronous handler for removing files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListener?: CmsFileGetListener`}),` — Custom synchronous or asynchronous handler for resolving file URLs or identifiers.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`typeof CmsFile`}),` — The `,c.jsx(t.code,{children:`CmsFile`}),` class constructor for optional call chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.init(
  async (file, group) => storage.upload(file, { group }),
  async (file, group) => storage.delete(file, { group }),
  async (file, group) => storage.getPublicUrl(file, { group })
)
`})}),`
`,c.jsx(t.h4,{id:`cmsfilereset`,children:c.jsx(t.code,{children:`CmsFile.reset`})}),`
`,c.jsx(t.p,{children:`Resets all custom file listeners back to the inactive no-op state.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.reset()
`})}),`
`,c.jsx(t.h3,{id:`file-operations`,children:`File Operations`}),`
`,c.jsx(t.h4,{id:`cmsfileget`,children:c.jsx(t.code,{children:`CmsFile.get`})}),`
`,c.jsxs(t.p,{children:[`Resolves a file URL or identifier via the configured `,c.jsx(t.code,{children:`getListener`}),`. Returns `,c.jsx(t.code,{children:`undefined`}),` when no listener is configured or the `,c.jsx(t.code,{children:`file`}),` argument is empty (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — File identifier, path, or descriptor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical file group (for example, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — Resolved non-empty file URL/identifier, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const avatarUrl = await CmsFile.get('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`cmsfileadd`,children:c.jsx(t.code,{children:`CmsFile.add`})}),`
`,c.jsxs(t.p,{children:[`Uploads or saves a file via the configured `,c.jsx(t.code,{children:`addListener`}),` with an optional group identifier (such as `,c.jsx(t.code,{children:`'user:avatar'`}),`). Does nothing and returns `,c.jsx(t.code,{children:`undefined`}),` when no listener is configured or the `,c.jsx(t.code,{children:`file`}),` input is empty (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — File payload (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, binary buffer, path/string, or descriptor object).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical file group (for example, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — Stored non-empty file URL/identifier, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const storedPath = await CmsFile.add(avatarBlob, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`cmsfileremove`,children:c.jsx(t.code,{children:`CmsFile.remove`})}),`
`,c.jsxs(t.p,{children:[`Removes a stored file via the configured `,c.jsx(t.code,{children:`removeListener`}),`. Does nothing and returns `,c.jsx(t.code,{children:`false`}),` when no listener is configured or the `,c.jsx(t.code,{children:`file`}),` argument is empty (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — File identifier, path, or descriptor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical file group (for example, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if removal succeeded (or if `,c.jsx(t.code,{children:`removeListener`}),` returned `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`void`}),`), otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const isRemoved = await CmsFile.remove('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsfilevalue`,children:c.jsx(t.code,{children:`CmsFileValue`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>`}),` — Supported file input payload for `,c.jsx(t.code,{children:`CmsFile.add`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileaddlistener`,children:c.jsx(t.code,{children:`CmsFileAddListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: CmsFileValue, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Custom callback signature for uploading or saving a file.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfilegetlistener`,children:c.jsx(t.code,{children:`CmsFileGetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: unknown, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Custom callback signature for resolving a file URL or path.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileremovelistener`,children:c.jsx(t.code,{children:`CmsFileRemoveListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: unknown, group?: string) => Promise<boolean | null | void> | boolean | null | void`}),` — Custom callback signature for deleting a stored file.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};