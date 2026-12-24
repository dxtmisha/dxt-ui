// md5:8e91df50841251576455930f499a1e27
import { type Undefined } from '../types/basicTypes';
/**
 * Is the variable equal to null or undefined.
 *
 * Является ли переменная равной null или undefined.
 * @param value input value / входное значение
 * @returns true if null or undefined / true, если null или undefined
 */
export declare function isNull<T = Undefined>(value?: T): value is Extract<Undefined, T | undefined>;
