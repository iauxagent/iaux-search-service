import { __decorate } from "tslib";
import { StringField } from '@internetarchive/iaux-item-metadata';
import { Memoize } from 'typescript-memoize';
import { SearchMetadata } from '../search-metadata';
/**
 * A model that describes a TV clip hit from a TV search via the PPS endpoint.
 *
 * The fields in here are cast to their respective field types. See `metadata-fields/field-type`.
 *
 * Add additional fields as needed.
 *
 * @export
 * @class TvClipHit
 */
export class TvClipHit {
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
     * Synthesized in processing of TVS API hit; TBD
     * Optional.
     */
    get highlight() {
        var _a;
        // Note: _not_ inside the fields object.
        return ((_a = this.rawMetadata.highlight) === null || _a === void 0 ? void 0 : _a.text)
            ? new StringField(this.rawMetadata.highlight.text)
            : undefined;
    }
    /** Optional. */
    get addeddate() {
        return this.fields.addeddate;
    }
    /** Optional. */
    get ad_id() {
        return this.fields.ad_id;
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
     * Contents of description in TVS API hit, TBD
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
    /** Optional. */
    get factcheck() {
        return this.fields.factcheck;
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
     * Computed during document construction.
     */
    get files_count() {
        return this.fields.files_count;
    }
    /**
     * Whether this hit represents a "clip" of a longer TV item.
     */
    get is_clip() {
        return this.fields.is_clip;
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
     * Optional (appears on TV sub-collections).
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
    get mediatype() {
        return this.fields.mediatype;
    }
    get num_clips() {
        return this.fields.num_clips;
    }
    /**
     * Computed during document construction.
     * Optional.
     */
    get num_favorites() {
        return this.fields.num_favorites;
    }
    /** Optional. */
    get publicdate() {
        return this.fields.publicdate;
    }
    /**
     * Computed in processing of FTS API hit.
     * Potentially irrelevant for TVS hit.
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
    /**
     * Optional.
     * Start time for TV hit.
     */
    get start() {
        var _a;
        return ((_a = this.rawMetadata.fields) === null || _a === void 0 ? void 0 : _a.start) != null
            ? new StringField(this.rawMetadata.fields.start)
            : undefined;
    }
    /**
     * Synthesized in processing of TVS API hit; TBD
     * Optional.
     */
    get __href__() {
        return this.fields.__href__;
    }
    /**
     * Derived in annotation of raw hits; TBD
     * Optional.
     */
    get __img__() {
        return this.fields.__img__;
    }
}
__decorate([
    Memoize()
], TvClipHit.prototype, "highlight", null);
__decorate([
    Memoize()
], TvClipHit.prototype, "start", null);
//# sourceMappingURL=tv-clip-hit.js.map