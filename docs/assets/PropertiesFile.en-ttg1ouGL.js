import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesFile - Filesystem Path Orchestrator`}),`
`,c.jsx(n.h1,{id:`propertiesfile-class`,children:`PropertiesFile Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesFile`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesFile`}),` class is a comprehensive static utility designed to orchestrate all filesystem-related tasks within the design system toolchain. It provides a platform-agnostic interface for path manipulation, synchronized IO, and recursive directory management, ensuring that file discovery and data persistence remain consistent across different operating systems and development environments.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Normalization`}),` — Automatically resolves OS-specific path separators and joins segments into standardized strings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Traversal`}),` — Provides specialized methods for deep exploration of directory structures with optional indexing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronized IO`}),` — Handles file reading (JSON/Text) and writing with automatic directory synthesis.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Discovery`}),` — Retrieves file timestamps and statistical data for cache invalidation logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Operations`}),` — Includes built-in checks for entry existence, type (file vs directory), and module status.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As a static class, `,c.jsx(n.code,{children:`PropertiesFile`}),` is self-initializing and ready for use upon import.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Check if a configuration exists
if (PropertiesFile.is('design-ui.json')) {
  const config = PropertiesFile.readFile('design-ui.json')
}

// Join paths safely
const fullPath = PropertiesFile.joinPath(['src', 'tokens', 'colors.json'])
`})}),`
`,c.jsx(n.h2,{id:`verification-methods`,children:`Verification Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(path): boolean`}),` — synchronously checks for the existence of a file or directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(path): boolean`}),` — determines if the specified path points to a directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModule(): boolean`}),` — determines if the project is connected as an external module.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`additional-system-methods`,children:`Additional System Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — searches for the monorepo root project directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`splitForDir(path: PropertiesFilePath): string[]`}),` — splits a path into directory segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parse(path: PropertiesFilePath): ParsedPath`}),` — parses path into components (root, dir, base, ext, name).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stat(path: PropertiesFilePath): Stats | undefined`}),` — returns fs.Stats information for the file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTime(path: PropertiesFilePath): string | undefined`}),` — returns last modified timestamp in ISO format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursiveWithIndex(path: PropertiesFilePath): string[]`}),` — recursively reads directory including index files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirOnlyRecursive(path: PropertiesFilePath): string[]`}),` — recursively returns directory paths only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirAndFileRecursive(path: PropertiesFilePath, fullPath?: PropertiesFilePath, isIndex?: boolean): string[]`}),` — recursively reads both directories and files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rename(path: PropertiesFilePath, newPath: PropertiesFilePath): void`}),` — renames or moves a file/directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`chmod(path: PropertiesFilePath, mode?: string | number): void`}),` — sets file permissions (chmod).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUrl(path: PropertiesFilePath): string`}),` — converts path to an absolute file URL for dynamic ESM imports.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`path-management-methods`,children:`Path Management Methods`}),`
`,c.jsx(n.h3,{id:`joinpath`,children:c.jsx(n.code,{children:`joinPath`})}),`
`,c.jsx(n.p,{children:`Joins multiple path segments into a single normalized path string using the OS separator.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — array or string of path segments.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const path = PropertiesFile.joinPath(['src', 'styles', 'main.css'])
// Returns: "src/styles/main.css" (on Mac/Linux) or "src\\styles\\main.css" (on Windows)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — joined and normalized path.`]}),`
`,c.jsx(n.h3,{id:`joinpathbyname`,children:c.jsx(n.code,{children:`joinPathByName`})}),`
`,c.jsx(n.p,{children:`Constructs a full file path by joining directory path, filename, and extension.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — directory path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — filename.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — file extension (defaults to `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const filePath = PropertiesFile.joinPathByName('data', 'user-profile', 'json')
// Returns: "data/user-profile.json"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getpathdir`,children:c.jsx(n.code,{children:`getPathDir`})}),`
`,c.jsx(n.p,{children:`Extracts the directory path from a full path. If a directory path is passed, returns it unchanged.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to a file or directory.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dirOnly = PropertiesFile.getPathDir('src/classes/App.ts')
// Returns: "src/classes"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getpathfile`,children:c.jsx(n.code,{children:`getPathFile`})}),`
`,c.jsx(n.p,{children:`Constructs an array of path segments for a file.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — base path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — filename.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — extension (defaults to `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const segments = PropertiesFile.getPathFile('dist', 'manifest')
// Returns: ["dist", "manifest.json"]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`})]}),`
`,c.jsx(n.h3,{id:`getroot`,children:c.jsx(n.code,{children:`getRoot`})}),`
`,c.jsxs(n.p,{children:[`Returns the current root project path (`,c.jsx(n.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const root = PropertiesFile.getRoot()
// Returns: "/Users/user/project"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getfilename`,children:c.jsx(n.code,{children:`getFileName`})}),`
`,c.jsx(n.p,{children:`Converts a name to kebab-case and adds the specified extension.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — element name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — extension (defaults to `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const name = PropertiesFile.getFileName('UserProfile', 'ts')
// Returns: "user-profile.ts"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`sep`,children:c.jsx(n.code,{children:`sep`})}),`
`,c.jsxs(n.p,{children:[`Returns the system-specific directory separator (`,c.jsx(n.code,{children:`/`}),` or `,c.jsx(n.code,{children:`\\`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const s = PropertiesFile.sep()
// Returns: "/"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`reading-methods`,children:`Reading Methods`}),`
`,c.jsx(n.h3,{id:`readfile`,children:c.jsx(n.code,{children:`readFile`})}),`
`,c.jsx(n.p,{children:`Synchronously reads and automatically parses file content. Returns an object if JSON, otherwise a string.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to the file.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = PropertiesFile.readFile<{ name: string }>('config.json')
// Returns: { name: "DXT" } (object)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`R | undefined`}),` — parsed data or `,c.jsx(n.code,{children:`undefined`}),` if file is missing.`]}),`
`,c.jsx(n.h3,{id:`readfileonly`,children:c.jsx(n.code,{children:`readFileOnly`})}),`
`,c.jsx(n.p,{children:`Reads file content as a raw string without any transformation.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to the file.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = PropertiesFile.readFileOnly('README.md')
// Returns: "# Project Title..." (string)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.h3,{id:`readdir`,children:c.jsx(n.code,{children:`readDir`})}),`
`,c.jsx(n.p,{children:`Reads the contents of a directory (list of child names).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to the directory.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = PropertiesFile.readDir('src')
// Returns: ["index.ts", "classes", "types"]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`})]}),`
`,c.jsx(n.h3,{id:`readdirrecursive`,children:c.jsx(n.code,{children:`readDirRecursive`})}),`
`,c.jsx(n.p,{children:`Recursively reads all files within a directory and its sub-folders.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to the directory.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const allFiles = PropertiesFile.readDirRecursive('src')
// Returns: ["index.ts", "classes/App.ts", "classes/DB.ts", ...]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`}),` — list of paths to all discovered files.`]}),`
`,c.jsx(n.h2,{id:`modification-methods`,children:`Modification Methods`}),`
`,c.jsx(n.h3,{id:`write`,children:c.jsx(n.code,{children:`write`})}),`
`,c.jsx(n.p,{children:`Saves data to a file, automatically synthesizing any missing parent directories.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — directory path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — filename.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — data to write.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — extension (defaults to `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.write('dist/cache', 'data', { id: 1 })
// Creates dist/cache/data.json with JSON content
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`writebypath`,children:c.jsx(n.code,{children:`writeByPath`})}),`
`,c.jsx(n.p,{children:`Writes data to an exact file path.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — full path to the file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transform: boolean`}),` — whether to stringify objects as JSON (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.writeByPath('logs/error.log', 'Critical error', false)
// Writes raw string to file without JSON transformation
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`createdir`,children:c.jsx(n.code,{children:`createDir`})}),`
`,c.jsx(n.p,{children:`Recursively creates a directory if it does not already exist.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to create.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.createDir('storage/images/2024')
// Creates the entire directory tree
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`copy`,children:c.jsx(n.code,{children:`copy`})}),`
`,c.jsx(n.p,{children:`Copies a file from the source path to the destination path.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — target path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathsSrc: PropertiesFilePath`}),` — source path.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.copy('backup/config.json', 'config.json')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`removefile`,children:c.jsx(n.code,{children:`removeFile`})}),`
`,c.jsx(n.p,{children:`Deletes the specified file.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to the file.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.removeFile('temp.tmp')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`removedir`,children:c.jsx(n.code,{children:`removeDir`})}),`
`,c.jsx(n.p,{children:`Recursively deletes a directory and all its contents.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — path to the directory.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.removeDir('dist/old-version')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-paths--io-synchronization-flow`,children:`The Paths & IO Synchronization Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesFile`}),` acts as the low-level synchronization layer for the entire library:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Normalization`}),`: Every method internally calls `,c.jsx(n.code,{children:`joinPath`}),` and `,c.jsx(n.code,{children:`toSep`}),`, which converts all incoming forward slashes into the OS-specific separator (e.g., `,c.jsx(n.code,{children:`\\`}),` on Windows).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Atomic Writes`}),`: When `,c.jsx(n.code,{children:`write()`}),` is called, the class first determines the target directory and executes `,c.jsx(n.code,{children:`createDir()`}),`, which recursively builds any missing folders before finally writing the content via `,c.jsx(n.code,{children:`fs.writeFileSync`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Context`}),`: The specialized recursive methods (`,c.jsx(n.code,{children:`readDirRecursive`}),`, etc.) allow the documentation and token engines to discover every file in a component tree without manually managing depth or recursion limits.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Root Resolution`}),`: It maintains an internal `,c.jsx(n.code,{children:`root`}),` (based on `,c.jsx(n.code,{children:`process.cwd()`}),`) to ensure that relative path segments are always resolved from the project's base directory.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};