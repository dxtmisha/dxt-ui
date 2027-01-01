// md5:fa06dbf5f50b3d610238baee67e9c97e true
/** Parses video timestamps and offsets (numbers, `'90s'`, `'1h2m3s'`, `'01:30'`) into non-negative seconds, returning undefined for invalid input. @keywords parse video time timestamp offset duration seconds format convert */
export declare function parseVideoTime(value?: string | number | null): number | undefined;