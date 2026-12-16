import { SearchMetadata } from '../search-metadata';
/**
 * A model that describes an item hit from a Metadata Search via the PPS endpoint.
 *
 * The fields in here are cast to their respective field types. See `metadata-fields/field-type`.
 *
 * Add additional fields as needed.
 *
 * @export
 * @class FavoritedSearchHit
 */
export class FavoritedSearchHit {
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
        var _a;
        return (_a = this.fields.query) === null || _a === void 0 ? void 0 : _a.value;
    }
    /** Optional. */
    get title() {
        return this.fields.title;
    }
    /** Optional. */
    get query() {
        return this.fields.query;
    }
    /**
     * Optional.
     */
    get date_favorited() {
        return this.fields.date_favorited;
    }
    /**
     * Optional.
     */
    get __href__() {
        return this.fields.__href__;
    }
}
//# sourceMappingURL=favorited-search-hit.js.map