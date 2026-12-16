import { __decorate } from "tslib";
import { Memoize } from 'typescript-memoize';
import { Metadata, } from '@internetarchive/iaux-item-metadata';
import { SearchReview } from './page-elements';
/**
 * Extra info about the target item that is returned for
 * the `item_details` page type.
 */
export class ExtraInfo {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    constructor(json) {
        this.rawResponse = json;
    }
    /** Total size in bytes of this item (incl. its members) */
    get item_size() {
        return this.rawResponse.item_size;
    }
    /** How many files are within this item proper (not incl. its members) */
    get files_count() {
        return this.rawResponse.files_count;
    }
    /** How many views this item has received in the past month */
    get month() {
        return this.rawResponse.month;
    }
    /** How many views this item has received in the past week */
    get week() {
        return this.rawResponse.week;
    }
    /** How many total views this item has received (all-time) */
    get downloads() {
        return this.rawResponse.downloads;
    }
    /** How many users have favorited this item */
    get num_favorites() {
        return this.rawResponse.num_favorites;
    }
    /** Additional message to appear in the page title for this item, if any */
    get title_message() {
        return this.rawResponse.title_message;
    }
    /** The primary parent collection that contains this one as a member, if any */
    get primary_collection() {
        return this.rawResponse.primary_collection;
    }
    /** URL for this item's header thumbnail image */
    get thumbnail_url() {
        return this.rawResponse.thumbnail_url;
    }
    /** How many reviews this item's members have */
    get num_reviews() {
        return this.rawResponse.num_reviews;
    }
    /** User details for the item uploader */
    get uploader_details() {
        return this.rawResponse.uploader_details;
    }
    /** Full MDAPI object for this item */
    get public_metadata() {
        if (!this.rawResponse.public_metadata)
            return undefined;
        return new Metadata(this.rawResponse.public_metadata);
    }
    // array of collection identifiers this item is part of
    get part_of() {
        return this.rawResponse.part_of;
    }
    // radio archive speech vs music definitions
    get speech_vs_music_asr_metadata() {
        return this.rawResponse.speech_vs_music_asr_metadata;
    }
    get reviews_metadata() {
        var _a;
        const reviews = (_a = this.rawResponse.reviews_metadata) !== null && _a !== void 0 ? _a : [];
        return reviews.map(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (review) => new SearchReview(review));
    }
}
__decorate([
    Memoize()
], ExtraInfo.prototype, "public_metadata", null);
__decorate([
    Memoize()
], ExtraInfo.prototype, "reviews_metadata", null);
//# sourceMappingURL=extra-info.js.map