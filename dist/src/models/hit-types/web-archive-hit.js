import { __decorate } from "tslib";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { DateField, StringField } from '@internetarchive/iaux-item-metadata';
import { MediaTypeField } from '@internetarchive/iaux-item-metadata';
import { SearchMetadata } from '../search-metadata';
import { Memoize } from 'typescript-memoize';
/**
 * A model that describes a set of captures for a given URL, as presented in the Web Archives tab
 * on a patron's profile page.
 *
 * The fields in here are cast to their respective field types. See `metadata-fields/field-type`.
 *
 * Add additional fields as needed.
 *
 * @export
 * @class WebArchiveHit
 */
export class WebArchiveHit {
    constructor(json) {
        var _a;
        this.rawMetadata = json;
        this.fields = new SearchMetadata((_a = json.fields) !== null && _a !== void 0 ? _a : {});
    }
    get identifier() {
        var _a;
        return (_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.url;
    }
    get mediatype() {
        return new MediaTypeField('web');
    }
    /** The URL that was captured */
    get title() {
        var _a, _b;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.url)
            ? new StringField((_b = this.rawMetadata.fields) === null || _b === void 0 ? void 0 : _b.url)
            : undefined;
    }
    /**
     * Optional.
     */
    get capture_dates() {
        var _a, _b;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.capture_dates)
            ? new DateField((_b = this.rawMetadata.fields) === null || _b === void 0 ? void 0 : _b.capture_dates)
            : undefined;
    }
    /**
     * Optional.
     */
    get __href__() {
        return this.fields.__href__;
    }
}
__decorate([
    Memoize()
], WebArchiveHit.prototype, "title", null);
__decorate([
    Memoize()
], WebArchiveHit.prototype, "capture_dates", null);
//# sourceMappingURL=web-archive-hit.js.map