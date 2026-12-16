// md5:d12ac4c6641ec9525941163f82c1125d true
import type { Plugin as VitePlugin, Rolldown } from 'vite';
/** Library component entry with name and match regex @keywords component, plugin */
export type PluginComponentItem = {
    name: string;
    /** Regex for matching component usage */
    reg: RegExp;
};
export type PluginComponentList = Record<string, PluginComponentItem>;
export type PluginComponentImports = PluginComponentItem[];
/** Name matcher: string prefix or RegExp @keywords clean, match, prefix */
export type PluginCleanMatch = string | RegExp;
/** Bundle CSS asset with original and current text @keywords css, asset, clean */
export type PluginCleanStyle = {
    asset: Rolldown.OutputAsset;
    /** Original CSS text */
    source: string;
    /** Processed CSS text */
    text: string;
};
/** Vite plugin configuration options @keywords plugin, config, options, style, clean */
export type PluginOptions = {
    /** Include styles */
    style?: boolean;
    /** Namespace for SCSS `@use` rule */
    styleNamespace?: string;
    /** Include main style file */
    styleMain?: boolean;
    /** Remove unused custom CSS properties after build (skipped with source maps) */
    styleClean?: boolean;
    /** CSS custom properties to preserve (prefix string or RegExp) */
    styleCleanKeep?: readonly PluginCleanMatch[];
    /** CSS custom properties eligible for removal (prefix string or RegExp; defaults to all unused) */
    styleCleanRemove?: readonly PluginCleanMatch[];
    /** Include components */
    component?: boolean;
    /** Generate source maps */
    map?: boolean;
    /** Additional Vite plugin options */
    viteOptions?: VitePlugin;
};