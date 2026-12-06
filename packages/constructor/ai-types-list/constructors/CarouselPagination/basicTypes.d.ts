// md5:02cc9b0c303157259801d0c1a7193ee5 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Visible window boundaries for dynamic pagination bullets. @keywords pagination, window, bullets */
export type CarouselPaginationWindow = {
  /** 1-based start index of the visible window. */
  windowStart: number;
  /** 1-based end index of the visible window. */
  windowEnd: number;
};

/** Binding attributes for fraction pagination element. @keywords fraction, pagination, binds */
export type CarouselPaginationFractionBinds = AriaList & {
  key?: string;
  class?: string;
};

/** Binding attributes for progress bar pagination element. @keywords progress, pagination, binds */
export type CarouselPaginationProgressBinds = AriaList & {
  key?: string;
  class?: string;
};

/** Dependency registration type for parent components. @keywords include, registration, component */
export type CarouselPaginationComponentInclude = {
  carouselPagination?: object;
};

/** Props for embedding CarouselPagination attributes inside parent components. @keywords props, include, carousel pagination */
export type CarouselPaginationPropsInclude<CarouselPagination extends CarouselPaginationPropsBasic = CarouselPaginationPropsBasic> = {
  /** Attributes forwarded to CarouselPagination. */
  carouselPaginationAttrs?: ConstrBind<CarouselPagination>;
};