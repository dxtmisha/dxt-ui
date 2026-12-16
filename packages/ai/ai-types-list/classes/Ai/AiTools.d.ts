// md5:59508c27f419032cf788017dffc28037 true
import { type ToolChoice, type ToolSet } from 'ai';
/** Manages Vercel AI SDK tools (`ToolSet`), `toolChoice`, and `stopWhen` conditions, auto-applying default step limits when tools are active @keywords AiTools, ToolSet, toolChoice, stopWhen, AI SDK */
export declare class AiTools {
    /** Initializes optional tool definitions, stop condition, and tool choice strategy @keywords constructor, init, tools, stopWhen, toolChoice */
    constructor(tools?: ToolSet, stopWhen?: AiStopWhen, toolChoice?: ToolChoice<ToolSet>);
    /** Checks whether no tools are currently registered @keywords isEmpty, empty, check, tools */
    isEmpty(): boolean;
    /** Checks whether a tool is registered under the given name @keywords has, exists, tool, check */
    has(name: string): boolean;
    /** Returns a shallow copy of all registered tool definitions @keywords get, tools, ToolSet, clone */
    get(): ToolSet;
    /** Returns an array of all registered tool names @keywords getNames, names, list, tools */
    getNames(): string[];
    /** Returns the configured `stopWhen` condition or step limit (defensively cloning arrays), if set @keywords getStopWhen, stopWhen, condition, steps */
    getStopWhen(): AiStopWhen | undefined;
    /** Returns the configured `toolChoice` strategy (defensively cloning object forms), if set @keywords getToolChoice, toolChoice, strategy */
    getToolChoice(): ToolChoice<ToolSet> | undefined;
    /** Replaces all registered tools with a shallow copy of the provided `ToolSet` @keywords set, replace, tools, ToolSet */
    set(tools?: ToolSet): this;
    /** Sets or clears the multi-step execution `stopWhen` condition or positive integer step count @keywords setStopWhen, stopWhen, steps, condition */
    setStopWhen(stopWhen?: AiStopWhen): this;
    /** Sets or clears the tool selection strategy (`'auto'`, `'none'`, `'required'`, or `{ type: 'tool', toolName }`) @keywords setToolChoice, toolChoice, strategy, auto, required, none */
    setToolChoice(toolChoice?: ToolChoice<ToolSet>): this;
    /** Registers or replaces a single tool definition by name @keywords add, register, tool, definition */
    add(name: string, definition: ToolSet[string]): this;
    /** Merges multiple tool definitions into the registered tool set @keywords addList, merge, batch, tools */
    addList(tools: ToolSet): this;
    /** Removes a registered tool by name @keywords remove, delete, tool */
    remove(name: string): this;
    /** Clears all registered tools, `stopWhen`, and `toolChoice` settings @keywords reset, clear, tools, stopWhen, toolChoice */
    reset(): this;
    /** Builds normalized Vercel AI SDK tool call parameters (`tools`, `toolChoice`, `stopWhen`), or an empty object when unconfigured @keywords toCallParams, params, AI SDK, ToolSet */
    toCallParams(): AiToolCallParams;
}