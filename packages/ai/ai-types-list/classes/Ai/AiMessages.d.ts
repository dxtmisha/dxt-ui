// md5:764f52377d7d803cf3b97ef2318826b5 true
import type { FilePart, ModelMessage, TextPart } from 'ai';
/** Manages multi-turn conversation message history with cloning, trimming, rollback, and serialization @keywords history, messages, chat, conversation, snapshot, rollback */
export declare class AiMessages {
    /** Initializes history with optional messages, sliding-window limit, and user-start trimming flag @keywords init, history, maxMessages, trimToUserStart */
    constructor(messages?: ModelMessage[], maxMessages?: number, trimToUserStart?: boolean);
    /** Checks whether conversation history is empty @keywords empty, count, length */
    isEmpty(): boolean;
    /** Checks whether trimming drops leading non-user messages @keywords trim, user, sliding-window */
    isTrimToUserStart(): boolean;
    /** Returns a cloned array of all stored messages @keywords messages, list, clone, read */
    get(): ModelMessage[];
    /** Returns cloned entries with id, createdAt, usage, and model metadata @keywords entries, metadata, clone */
    getEntries(): AiMessageEntry[];
    /** Returns a cloned message entry at the given index @keywords entry, index, metadata */
    getEntry(index: number): AiMessageEntry | undefined;
    /** Returns a cloned copy of the most recent message @keywords last, latest, message */
    getLast(): ModelMessage | undefined;
    /** Returns the index of the most recent user message, or -1 if none @keywords user, index, last, search */
    getLastUserIndex(): number;
    /** Returns the number of stored messages @keywords length, count, size */
    getLength(): number;
    /** Returns the configured sliding-window message limit @keywords limit, maxMessages, window */
    getMaxMessages(): number | undefined;
    /** Replaces entire history with cloned copies of the given messages @keywords replace, messages, reset */
    set(messages?: ModelMessage[]): this;
    /** Replaces entire history with cloned full AiMessageEntry records @keywords replace, entries, metadata */
    setEntries(entries?: AiMessageEntry[]): this;
    /** Sets positive integer message limit and immediately trims excess history @keywords limit, maxMessages, trim, window */
    setMaxMessages(maxMessages?: number): this;
    /** Configures whether trimming drops leading non-user messages @keywords trim, user, sliding-window */
    setTrimToUserStart(trimToUserStart: boolean): this;
    /** Appends a message with optional metadata and applies sliding-window limit @keywords append, push, add, message, meta */
    add(message: ModelMessage, meta?: AiMessageMeta): this;
    /** Appends an assistant text message with optional metadata @keywords append, assistant, text, reply */
    addAssistant(content: string, meta?: AiMessageMeta): this;
    /** Appends multiple messages, applying optional metadata to the last one @keywords append, batch, list, messages */
    addList(messages: ModelMessage[], meta?: AiMessageMeta): this;
    /** Appends a user message from text or content parts with optional metadata @keywords append, user, prompt, parts */
    addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this;
    /** Removes and returns the most recent message @keywords pop, remove, rollback, undo */
    removeLast(): ModelMessage | undefined;
    /** Replaces message at index, preserving id unless overridden in meta @keywords update, replace, edit, index */
    updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean;
    /** Clears all stored messages @keywords clear, reset, empty */
    reset(): this;
    /** Restores history, maxMessages, and trimToUserStart from a serialized snapshot @keywords deserialize, restore, load, snapshot */
    fromJSON(snapshot: AiMessagesSnapshot): this;
    /** Exports history and settings as a JSON-serializable snapshot @keywords serialize, export, save, snapshot */
    toJSON(): AiMessagesSnapshot;
    /** Removes all messages from the given zero-based index onward @keywords truncate, rollback, slice, delete */
    truncateFrom(index: number): this;
}