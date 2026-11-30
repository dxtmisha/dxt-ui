// md5:de6e314a67b9912f343106a992df43b8 true
import type { NumberOrString } from '@dxtmisha/functional';

export interface LabelSlots {
    default?(props: any): any;
}

export interface LabelAlternativeSlots {
    label?(props: any): any;
}

export interface LabelNumberSlots extends LabelSlots {}

export interface LabelHighlightSlots extends LabelSlots {}

export type LabelProps = {
    label?: NumberOrString;
    labelId?: string;
};

/** Numeric label configuration with optional localization and formatting. @keywords label, number, formatting */
export type LabelNumberProps = LabelProps & {
    labelMax?: NumberOrString;
    formatting?: boolean;
    language?: string;
};

/** Highlighted label configuration with pattern matching and search capabilities. @keywords label, highlight, search */
export type LabelHighlightProps = LabelProps & {
    highlight?: string;
    highlightLengthStart?: number;
    value?: any;
    search?: string;
};