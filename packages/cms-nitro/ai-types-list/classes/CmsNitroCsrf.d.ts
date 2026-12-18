// md5:7de4321080bf1986ce5b05cfa998bf5a true
import { type HTTPEvent } from 'nitro/h3';
/** ErrorCenter group name for CMS Nitro HTTP security events. @keywords ErrorCenter, cms-nitro, security */
export declare const CMS_NITRO_ERROR_GROUP = "cms-nitro";
/** Nitro/H3 CSRF protection guard validating Origin, Referer, and Sec-Fetch-Site headers on state-changing requests. @keywords csrf, nitro, h3, origin, referer, sec-fetch-site */
export declare class CmsNitroCsrf {
    /** Checks whether an HTTP method is safe (GET, HEAD, OPTIONS) and exempt from CSRF verification. @keywords csrf, safe-method, http-method */
    static isSafeMethod(method?: string): boolean;
    /** Evaluates whether an incoming Nitro HTTPEvent or Fetch Request passes CSRF verification. @keywords csrf, validate, http-event, request, origin */
    static isValid(input: HTTPEvent | Request, options?: CmsNitroCsrfOptions): boolean;
    /** Enforces CSRF validation, logging mismatches to ErrorCenter and throwing an HTTP 403 HTTPError. @keywords csrf, verify, error-center, http-403, security */
    static verify(input: HTTPEvent | Request, options?: CmsNitroCsrfOptions): void;
}