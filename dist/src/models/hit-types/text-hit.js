import { __decorate } from "tslib";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NumberField, } from '@internetarchive/iaux-item-metadata';
import { StringField } from '@internetarchive/iaux-item-metadata';
import { Memoize } from 'typescript-memoize';
import { SearchMetadata } from '../search-metadata';
/**
 * A model that describes a textual hit from a full text search via the PPS endpoint.
 *
 * The fields in here are cast to their respective field types. See `metadata-fields/field-type`.
 *
 * Add additional fields as needed.
 *
 * @export
 * @class TextHit
 */
export class TextHit {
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
    /**
     * Synthesized in processing of FTS API hit; TBD
     * Optional.
     */
    get highlight() {
        var _a;
        // Note: _not_ inside the fields object.
        return ((_a = this.rawMetadata.highlight) === null || _a === void 0 ? void 0 : _a.text)
            ? new StringField(this.rawMetadata.highlight.text)
            : undefined;
    }
    /**
     * May be stale in FTS.
     * Optional.
     */
    get addeddate() {
        return this.fields.addeddate;
    }
    /** Optional. */
    get avg_rating() {
        return this.fields.avg_rating;
    }
    /** Multivalued. */
    get collection() {
        return this.fields.collection;
    }
    get created_on() {
        return this.fields.created_on;
    }
    /**
     * Optional.
     * Multivalued.
     */
    get creator() {
        return this.fields.creator;
    }
    /** Optional. */
    get date() {
        return this.fields.date;
    }
    /**
     * Contents of hilighting in FTS API hit, TBD
     * Optional.
     * Multivalued.
     */
    get description() {
        return this.fields.description;
    }
    /**
     * Total views over ITEM (not text) lifetime, updated by audit consultation with Views API.
     * Optional.
     */
    get downloads() {
        return this.fields.downloads;
    }
    get filename() {
        return this.fields.filename;
    }
    get file_basename() {
        return this.fields.file_basename;
    }
    get file_creation_mtime() {
        return this.fields.file_creation_mtime;
    }
    /**
     * Format varies.
     * Optional.
     */
    get issue() {
        return this.fields.issue;
    }
    get mediatype() {
        return this.fields.mediatype;
    }
    /** Optional. */
    get page_num() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.page_num) != null
            ? new NumberField(this.rawMetadata.fields.page_num)
            : undefined;
    }
    /** Optional. */
    get publicdate() {
        return this.fields.publicdate;
    }
    /**
     * Computed in processing of FTS API hit.
     */
    get result_in_subfile() {
        return this.fields.result_in_subfile;
    }
    /** Optional. */
    get reviewdate() {
        return this.fields.reviewdate;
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
    get updated_on() {
        return this.fields.updated_on;
    }
    /**
     * Computed from date.
     * Optional.
     */
    get year() {
        return this.fields.year;
    }
    /**
     * Synthesized in processing of FTS API hit; TBD
     * Optional.
     */
    get __href__() {
        return this.fields.__href__;
    }
}
__decorate([
    Memoize()
], TextHit.prototype, "highlight", null);
__decorate([
    Memoize()
], TextHit.prototype, "page_num", null);
//# sourceMappingURL=text-hit.js.map