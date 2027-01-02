import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/config/Classes/FileSystem - Filesystem Path Orchestrator`}),`
`,c.jsx(t.h1,{id:`filesystem-class`,children:`FileSystem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FileSystem`}),` class is a comprehensive static utility designed to orchestrate all filesystem-related tasks across the toolchain. It provides a platform-agnostic interface for path manipulation, synchronized IO, gzip compression, and recursive directory management, ensuring consistent file discovery and data persistence across operating systems.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Normalization`}),` — Automatically resolves OS-specific path separators and joins `,c.jsx(t.code,{children:`string | readonly string[]`}),` segments into standardized strings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Traversal`}),` — Provides specialized methods for deep exploration of directory structures with optional `,c.jsx(t.code,{children:`index.ts`}),` shortcutting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronized IO & Compression`}),` — Handles file reading (JSON/Text), writing with automatic directory synthesis, and gzip/gunzip streaming.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Discovery`}),` — Retrieves file timestamps and `,c.jsx(t.code,{children:`fs.Stats`}),` metadata for cache invalidation logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Operations`}),` — Includes built-in checks for entry existence, type (file vs directory), and module status.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As a static class, `,c.jsx(t.code,{children:`FileSystem`}),` is self-initializing and ready for use upon import.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FileSystem } from '@dxtmisha/config'

// Check if a configuration exists
if (FileSystem.is('design.config.json')) {
  const config = FileSystem.readFile('design.config.json')
}

// Join paths safely (supports readonly tuples)
const fullPath = FileSystem.joinPath(['src', 'tokens', 'colors.json'] as const)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`filesystempath`,children:c.jsx(t.code,{children:`FileSystemPath`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | readonly string[]`}),` — A path string or readonly array of path segments.`]}),`
`,c.jsx(t.h3,{id:`filesystemvaluet--unknown`,children:c.jsx(t.code,{children:`FileSystemValue<T = unknown>`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | Record<string, T> | Buffer`}),` — Supported data types for writing files.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`verification--system`,children:`Verification & System`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(path: FileSystemPath): boolean`}),` — Synchronously checks for the existence of a file or directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(path: FileSystemPath): boolean`}),` — Determines if the specified path points to a directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModule(): boolean`}),` — Determines if the package is connected as an external `,c.jsx(t.code,{children:`node_modules`}),` module.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRoot(): string`}),` — Returns the current root directory path (`,c.jsx(t.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stat(path: FileSystemPath): Stats | undefined`}),` — Returns `,c.jsx(t.code,{children:`fs.Stats`}),` information for the file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTime(path: FileSystemPath): string | undefined`}),` — Returns the last modified timestamp in standard format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUrl(path: FileSystemPath): string`}),` — Converts the path to an absolute `,c.jsx(t.code,{children:`file://`}),` URL for dynamic ESM imports.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`path-management`,children:`Path Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`joinPath(path: FileSystemPath): string`}),` — Joins path segments into a normalized OS path string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`joinPathByName(path: FileSystemPath, name: string, extension?: string): string`}),` — Joins directory path with a kebab-cased filename and extension (default `,c.jsx(t.code,{children:`'json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(name: string, extension?: string): string`}),` — Formats a filename in kebab-case with the given extension.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathDir(path: FileSystemPath): string`}),` — Returns the directory path, stripping any filename.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathFile(path: FileSystemPath, name: string, extension?: string): string[]`}),` — Returns an array of path segments ending with the formatted filename.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`splitForDir(path: FileSystemPath): string[]`}),` — Splits a directory path into individual segments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parse(path: FileSystemPath): ParsedPath`}),` — Parses a path into its constituent components (`,c.jsx(t.code,{children:`root`}),`, `,c.jsx(t.code,{children:`dir`}),`, `,c.jsx(t.code,{children:`base`}),`, `,c.jsx(t.code,{children:`ext`}),`, `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sep(): string`}),` — Returns the OS directory separator symbol.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSep(path: string): string`}),` — Replaces `,c.jsx(t.code,{children:`/`}),` separators with the current OS separator.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`directory-traversal`,children:`Directory Traversal`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDir(path: FileSystemPath): string[]`}),` — Reads entries in a directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursive(path: FileSystemPath): string[]`}),` — Recursively collects all file paths in a directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursiveWithIndex(path: FileSystemPath): string[]`}),` — Recursively collects file paths, stopping at `,c.jsx(t.code,{children:`index.ts`}),` when present in a subdirectory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirOnlyRecursive(path: FileSystemPath): string[]`}),` — Recursively collects directory paths only.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[]`}),` — Recursively collects both directory and file paths.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`file-io-compression--mutations`,children:`File IO, Compression & Mutations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile<R>(path: FileSystemPath): R | undefined`}),` — Reads and parses a file (JSON or raw text), returning `,c.jsx(t.code,{children:`undefined`}),` on missing or unreadable files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFileOnly(path: FileSystemPath): string | undefined`}),` — Reads raw text content without parsing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createDir(path: FileSystemPath): void`}),` — Synchronously creates missing directories along the path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void`}),` — Writes data to a named file, creating parent directories and formatting objects as JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void`}),` — Writes string, JSON object, or `,c.jsx(t.code,{children:`Buffer`}),` to the exact path with LF line-ending normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void`}),` — Compresses content with gzip and writes to disk.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copy(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Copies a file from `,c.jsx(t.code,{children:`pathsSrc`}),` to `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Decompresses a gzip file from `,c.jsx(t.code,{children:`pathsSrc`}),` and writes to `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeDir(path: FileSystemPath): void`}),` — Recursively removes a directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeFile(path: FileSystemPath): void`}),` — Deletes a file if it exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rename(path: FileSystemPath, newPath: FileSystemPath): void`}),` — Renames or moves a file or directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`chmod(path: FileSystemPath, mode?: string | number): void`}),` — Changes file permissions (default `,c.jsx(t.code,{children:`0o755`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};