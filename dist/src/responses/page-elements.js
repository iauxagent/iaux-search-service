import { __decorate } from "tslib";
import { Review } from '@internetarchive/iaux-item-metadata';
import { Memoize } from 'typescript-memoize';
export class SearchReview extends Review {
    get reviewer_account_status() {
        var _a;
        return (_a = this.account_status) === null || _a === void 0 ? void 0 : _a.status;
    }
    get reviewer_account_status_reason() {
        var _a;
        return (_a = this.account_status) === null || _a === void 0 ? void 0 : _a.reason;
    }
    get __href__() {
        return this.rawValue.__href__;
    }
    /**
     * Parses the raw reviewer_account_status string into a structured object
     *
     * Examples of raw strings:
     * - "ok"
     * - "locked__darked"
     * - "unknown__account_not_found__by_itemname"
     */
    get account_status() {
        const rawStatus = this.rawValue.reviewer_account_status;
        if (!rawStatus)
            return undefined;
        let status = 'unknown';
        let reason;
        if (rawStatus.startsWith('ok')) {
            status = 'ok';
        }
        if (rawStatus.startsWith('locked')) {
            status = 'locked';
        }
        const reasonParts = rawStatus.split('__');
        if (reasonParts.length > 1) {
            reason = reasonParts.slice(1).join('__');
        }
        return { status, reason };
    }
}
__decorate([
    Memoize()
], SearchReview.prototype, "account_status", null);
export const LENDING_SUB_ELEMENTS = [
    'loans',
    'waitlist',
    'loan_history',
];
/**
 * Converts dates from web capture "YYYYMMDDhhmmss" format to ISO-8601 "YYYY-MM-DDThh:mm:ssZ" format.
 */
function fixWebCaptureDateFormatting(date) {
    const year = date.slice(0, 4);
    const month = date.slice(4, 6);
    const day = date.slice(6, 8);
    const hour = date.slice(8, 10);
    const minute = date.slice(10, 12);
    const second = date.slice(12, 14);
    return `${year}-${month}-${day}T${hour}:${minute}:${second}Z`;
}
/**
 * Converts an array of web archive entries to an array of objects compatible with the search hit constructors
 */
export function convertWebArchivesToSearchHits(pageElement) {
    var _a;
    const results = [];
    for (const entry of pageElement) {
        if (!((_a = entry.captures) === null || _a === void 0 ? void 0 : _a.length))
            continue;
        // url must not be percent-encoded — Wayback Machine matches on the raw URL
        const href = `https://web.archive.org/web/${entry.captures[0]}/${entry.url}`;
        results.push({
            hit_type: 'web_archive',
            fields: {
                url: entry.url,
                capture_dates: entry.captures.map(date => fixWebCaptureDateFormatting(date)),
                __href__: href,
            },
        });
    }
    return results;
}
//# sourceMappingURL=page-elements.js.map