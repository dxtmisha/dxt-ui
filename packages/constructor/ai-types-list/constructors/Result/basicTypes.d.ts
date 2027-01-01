// md5:5237543e1c889cb7c496d7b3c2ce7210 true
import type { ConstrBind } from '@dxtmisha/functional';
export type ResultStatus = 'success' | 'error' | 'warning' | 'info' | 'empty';
export type ResultComponentInclude = {
    result?: object;
};
export type ResultPropsInclude<Result extends ResultPropsBasic = ResultPropsBasic> = {
    resultAttrs?: ConstrBind<Result>;
};