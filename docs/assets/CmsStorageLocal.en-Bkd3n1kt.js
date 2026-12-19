import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsStorageLocal - Local Filesystem Storage Provider`}),`
`,c.jsx(n.h1,{id:`cmsstoragelocal-class`,children:`CmsStorageLocal Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsStorageLocal`}),` class extends `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` to implement a `,c.jsx(n.code,{children:`CmsStorageProvider`}),` backed by the `,c.jsx(n.strong,{children:`local filesystem`}),` (files and folders) using lazy-loaded Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),` modules. Each entry is persisted atomically as a UTF-8 JSON file (`,c.jsx(n.code,{children:`{ value, expiresAt? }`}),`) inside nested folders organized by prefix and logical group.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero External Dependencies`}),` — uses built-in Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),` loaded lazily via `,c.jsx(n.code,{children:`loadSdk()`}),`, avoiding module-level failures in non-Node runtimes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Atomic File Writes & Folder Organization`}),` — creates nested directories automatically (`,c.jsx(n.code,{children:`<directory>/<prefix>/g/<group>/<key>.json`}),` or `,c.jsx(n.code,{children:`<directory>/<prefix>/root/<key>.json`}),`) and writes via temporary file + `,c.jsx(n.code,{children:`rename()`}),` to prevent corrupted reads under concurrency.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Path-Traversal Containment`}),` — enforces `,c.jsx(n.code,{children:`resolveSafePath()`}),` containment inside the configured root `,c.jsx(n.code,{children:`directory`}),` in addition to `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` segment encoding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Clearing`}),` — `,c.jsx(n.code,{children:`clear(group)`}),` removes only that group's folder, `,c.jsx(n.code,{children:`clear()`}),` with a `,c.jsx(n.code,{children:`prefix`}),` removes only the prefix folder, and `,c.jsx(n.code,{children:`clear()`}),` without a `,c.jsx(n.code,{children:`prefix`}),` removes only `,c.jsx(n.code,{children:`g/`}),` and `,c.jsx(n.code,{children:`root/`}),` while preserving unrelated files in `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly directory: string`}),` — Trimmed root directory path validated via `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected modulesPromise?: Promise<LocalStorageModules>`}),` — Cached dynamic import promise for `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),` (automatically reset on load failure).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeSequence: number`}),` — Monotonic per-instance counter ensuring unique temporary file names during atomic writes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsstoragelocal`,children:c.jsx(n.code,{children:`new CmsStorageLocal`})}),`
`,c.jsxs(n.p,{children:[`Initializes the local filesystem storage provider and validates that `,c.jsx(n.code,{children:`options.directory`}),` is a non-empty string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageLocalOptions`}),` — Root directory path and optional key prefix.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsStorageLocal`}),` — Configured local filesystem storage provider instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCms } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({
  directory: './.cms-storage',
  prefix: 'cms-cache'
})

await initCms({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.h3,{id:`public-interface-inherited-from-cmsstorageabstract`,children:[`Public Interface (Inherited from `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads and parses a non-expired JSON file from disk, lazily deleting expired files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — Atomically serializes and writes a JSON file with optional TTL, creating parent folders recursively.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — Deletes a JSON file by key and optional group, ignoring missing files (`,c.jsx(n.code,{children:`ENOENT`}),` / `,c.jsx(n.code,{children:`ENOTDIR`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(group?: string | null): Promise<void>`}),` — Recursively removes the target group folder, prefix folder, or `,c.jsx(n.code,{children:`g/`}),` and `,c.jsx(n.code,{children:`root/`}),` storage folders.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — Returns bound `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` callbacks for `,c.jsx(n.code,{children:`CmsStorage.init()`}),` or `,c.jsx(n.code,{children:`initCms({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-implementation-methods`,children:`Protected Implementation Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — Extends base missing-resource detection with Node.js `,c.jsx(n.code,{children:`ENOENT`}),` and `,c.jsx(n.code,{children:`ENOTDIR`}),` error codes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getModules(): Promise<LocalStorageModules>`}),` — Lazily imports and caches `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),` via `,c.jsx(n.code,{children:`loadSdk()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — Recursively deletes the folder for `,c.jsx(n.code,{children:`prefix`}),`, or both `,c.jsx(n.code,{children:`g/`}),` and `,c.jsx(n.code,{children:`root/`}),` when `,c.jsx(n.code,{children:`prefix`}),` is empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — Removes a JSON file via `,c.jsx(n.code,{children:`fs.unlink()`}),`, ignoring missing file errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — Reads a UTF-8 JSON file via `,c.jsx(n.code,{children:`fs.readFile()`}),`, returning `,c.jsx(n.code,{children:`undefined`}),` when missing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — Resolves a storage key or prefix to an absolute path strictly contained inside `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeRaw(storageKey: string, payload: string): Promise<void>`}),` — Atomically writes `,c.jsx(n.code,{children:`payload`}),` via a unique temporary file and `,c.jsx(n.code,{children:`fs.rename()`}),`, cleaning up the temporary file on failure.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsstoragelocaloptions`,children:`CmsStorageLocalOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string`}),` — Root directory path where storage folders and JSON files are persisted (required, non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional subfolder prefix isolating stored entries inside a shared root directory.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};