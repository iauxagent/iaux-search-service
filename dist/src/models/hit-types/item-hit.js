import { __decorate } from "tslib";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { BooleanField, NumberField, StringField, } from '@internetarchive/iaux-item-metadata';
import { SearchReview } from '../../responses/page-elements';
import { SearchMetadata } from '../search-metadata';
import { Memoize } from 'typescript-memoize';
/**
 * A model that describes an item hit from a Metadata Search via the PPS endpoint.
 *
 * The fields in here are cast to their respective field types. See `metadata-fields/field-type`.
 *
 * Add additional fields as needed.
 *
 * @export
 * @class ItemHit
 */
export class ItemHit {
    constructor(json) {
        var _a;
        this.rawMetadata = json;
        this.fields = new SearchMetadata((_a = json.fields) !== null && _a !== void 0 ? _a : {});
    }
    /**
     * The item identifier.
     *
     * _Note_: This is a plain string instead of a `MetadataField` since it's
     * the primary key of the item.
     */
    get identifier() {
        return this.fields.identifier;
    }
    /** Optional. */
    get addeddate() {
        return this.fields.addeddate;
    }
    /** Optional. */
    get avg_rating() {
        return this.fields.avg_rating;
    }
    /**
     * May be a superset of metadata collection field.
     * Multivalued.
     */
    get collection() {
        return this.fields.collection;
    }
    /**
     * Computed during document construction, for collection items only.
     * Optional.
     */
    get collection_files_count() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.collection_files_count) != null
            ? new NumberField(this.rawMetadata.fields.collection_files_count)
            : undefined;
    }
    /**
     * In bytes; computed during document construction, for collection items only.
     * Optional.
     */
    get collection_size() {
        return this.fields.collection_size;
    }
    /**
     * Optional.
     * Multivalued.
     */
    get creator() {
        return this.fields.creator;
    }
    /**
     * Optional.
     */
    get date() {
        return this.fields.date;
    }
    /** Optional. */
    get description() {
        return this.fields.description;
    }
    /**
     * Total views over item lifetime, updated by audit consultation with Views API.
     * Optional.
     */
    get downloads() {
        return this.fields.downloads;
    }
    /**
     * Computed during document construction.
     */
    get files_count() {
        return this.fields.files_count;
    }
    /**
     * Optional.
     * Multivalued.
     */
    get genre() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.genre) != null
            ? new StringField(this.rawMetadata.fields.genre)
            : undefined;
    }
    /**
     * Item characterization including noindex status.
     * Multivalued.
     */
    get indexflag() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.indexflag) != null
            ? new StringField(this.rawMetadata.fields.indexflag)
            : undefined;
    }
    /**
     * Format varies.
     * Optional.
     */
    get issue() {
        return this.fields.issue;
    }
    /**
     * Computed during document construction.
     * Optional.
     */
    get item_count() {
        return this.fields.item_count;
    }
    /**
     * In bytes; computed during document construction.
     */
    get item_size() {
        return this.fields.item_size;
    }
    /**
     * Optional.
     * Multivalued.
     */
    get language() {
        return this.fields.language;
    }
    /**
     * May be stale.
     * Optional.
     */
    get lending___available_to_borrow() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.lending___available_to_borrow) != null
            ? new BooleanField(this.rawMetadata.fields.lending___available_to_borrow)
            : undefined;
    }
    /**
     * May be stale.
     * Optional.
     */
    get lending___available_to_browse() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.lending___available_to_browse) != null
            ? new BooleanField(this.rawMetadata.fields.lending___available_to_browse)
            : undefined;
    }
    /**
     * May be stale.
     * Optional.
     */
    get lending___available_to_waitlist() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.lending___available_to_waitlist) != null
            ? new BooleanField(this.rawMetadata.fields.lending___available_to_waitlist)
            : undefined;
    }
    /**
     * May be stale.
     * Optional.
     */
    get lending___status() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.lending___status) != null
            ? new StringField(this.rawMetadata.fields.lending___status)
            : undefined;
    }
    /** Optional. */
    get licenseurl() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.licenseurl) != null
            ? new StringField(this.rawMetadata.fields.licenseurl)
            : undefined;
    }
    get mediatype() {
        return this.fields.mediatype;
    }
    /**
     * Views over a month, updated by audit consultation with Views API.
     * Optional.
     */
    get month() {
        return this.fields.month;
    }
    /** Optional. */
    get noindex() {
        return this.fields.noindex;
    }
    /**
     * Computed during document construction.
     * Optional.
     */
    get num_favorites() {
        return this.fields.num_favorites;
    }
    /**
     * Computed during document construction.
     * Optional.
     */
    get num_reviews() {
        return this.fields.num_reviews;
    }
    /** Optional. */
    get publicdate() {
        return this.fields.publicdate;
    }
    /** Optional. */
    get reviewdate() {
        return this.fields.reviewdate;
    }
    /**
     * Optional.
     * Only present when requesting the reviews page_element of an account_details page.
     * Contains data about the target user's review on this item.
     * Note: this property is not a standard field type and there is no need to call `.value`/`.values` on it.
     */
    get review() {
        const reviewData = this.rawMetadata.review;
        return reviewData ? new SearchReview(reviewData) : undefined;
    }
    /**
     * Format varies.
     * Optional.
     */
    get source() {
        return this.fields.source;
    }
    /**
     * Optional.
     * Multivalued.
     */
    get subject() {
        return this.fields.subject;
    }
    /** Optional. */
    get title() {
        return this.fields.title;
    }
    /** Optional. */
    get type() {
        return this.fields.type;
    }
    /** Optional. */
    get volume() {
        return this.fields.volume;
    }
    /**
     * Views over a seven-day period, updated by audit consultation with Views API.
     * Optional.
     */
    get week() {
        return this.fields.week;
    }
    /**
     * Computed from date.
     * Optional.
     */
    get year() {
        return this.fields.year;
    }
}
__decorate([
    Memoize()
], ItemHit.prototype, "collection_files_count", null);
__decorate([
    Memoize()
], ItemHit.prototype, "genre", null);
__decorate([
    Memoize()
], ItemHit.prototype, "indexflag", null);
__decorate([
    Memoize()
], ItemHit.prototype, "lending___available_to_borrow", null);
__decorate([
    Memoize()
], ItemHit.prototype, "lending___available_to_browse", null);
__decorate([
    Memoize()
], ItemHit.prototype, "lending___available_to_waitlist", null);
__decorate([
    Memoize()
], ItemHit.prototype, "lending___status", null);
__decorate([
    Memoize()
], ItemHit.prototype, "licenseurl", null);
__decorate([
    Memoize()
], ItemHit.prototype, "review", null);
//# sourceMappingURL=item-hit.js.map