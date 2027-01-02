// md5:ebdb364e43515118e5cd80d4757eacc7 true
import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional';
/** Slot data passed to ArticleCard slots (title, rubric, author, date). @keywords ArticleCard slot data label rubric author date */
export type ArticleCardSlotData = {
    label?: NumberOrString;
    rubric?: string;
    author?: string;
    date?: NumberOrStringOrDate;
};