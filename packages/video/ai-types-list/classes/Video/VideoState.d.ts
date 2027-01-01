// md5:7173af4e51dd7972e015560181fe527c true
/** Tracks runtime playback state with chainable mutations and immutable snapshots. @keywords video state playback snapshot store */
export declare class VideoState {
  /** Initializes state with optional snapshot overrides. @keywords constructor init state overrides */
  constructor(initialState?: Partial<VideoStateSnapshot>);
  /** Checks whether playback status is `'ended'`. @keywords ended complete finished */
  isEnded(): boolean;
  /** Checks whether fullscreen mode is active. @keywords fullscreen flag */
  isFullscreen(): boolean;
  /** Checks whether loop playback is enabled. @keywords loop repeat flag */
  isLoop(): boolean;
  /** Checks whether audio is muted. @keywords muted audio silence */
  isMuted(): boolean;
  /** Checks whether playback is inactive, i.e. status is neither `'playing'` nor `'buffering'`. @keywords paused inactive idle */
  isPaused(): boolean;
  /** Checks whether playback status is `'playing'`. @keywords playing active */
  isPlaying(): boolean;
  /** Checks whether the player is initialized and ready. @keywords ready initialized */
  isReady(): boolean;
  /** Returns buffered position in seconds. @keywords buffered progress seconds */
  getBuffered(): number;
  /** Returns current playback time in seconds. @keywords currentTime position seconds */
  getCurrentTime(): number;
  /** Returns total media duration in seconds. @keywords duration total seconds */
  getDuration(): number;
  /** Returns last recorded playback error, if any. @keywords error failure */
  getError(): unknown;
  /** Returns playback speed multiplier. @keywords playbackRate speed rate */
  getPlaybackRate(): number;
  /** Returns an immutable snapshot of all state fields. @keywords snapshot immutable state clone */
  getSnapshot(): VideoStateSnapshot;
  /** Returns current lifecycle status. @keywords status lifecycle state */
  getStatus(): VideoStatus;
  /** Returns normalized volume level in `[0, 1]`. @keywords volume level audio */
  getVolume(): number;
  /** Sets buffered position in seconds. @keywords set buffered progress */
  setBuffered(buffered: number): this;
  /** Sets current playback time in seconds. @keywords set currentTime seek position */
  setCurrentTime(currentTime: number): this;
  /** Sets total duration in seconds. @keywords set duration total */
  setDuration(duration: number): this;
  /** Sets last playback error. @keywords set error failure */
  setError(error: unknown): this;
  /** Sets fullscreen mode flag. @keywords set fullscreen flag */
  setFullscreen(fullscreen: boolean): this;
  /** Sets loop playback flag. @keywords set loop repeat */
  setLoop(loop: boolean): this;
  /** Sets muted audio flag. @keywords set muted audio */
  setMuted(muted: boolean): this;
  /** Sets playback speed multiplier, clamped to `[0.1, 16]`. @keywords set playbackRate speed rate */
  setPlaybackRate(playbackRate: number): this;
  /** Sets player ready flag. @keywords set ready initialized */
  setReady(ready: boolean): this;
  /** Sets lifecycle status. @keywords set status lifecycle */
  setStatus(status: VideoStatus): this;
  /** Sets volume level, clamped to `[0, 1]`. @keywords set volume audio level */
  setVolume(volume: number): this;
  /** Applies partial state updates. @keywords update patch partial state */
  update(partialState: Partial<VideoStateSnapshot>): this;
  /** Resets state fields to default idle values. @keywords reset idle defaults */
  reset(): this;
}