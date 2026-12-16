import { __decorate } from "tslib";
import { BooleanField, DateField, Metadata, NumberField, StringField, } from '@internetarchive/iaux-item-metadata';
import { Memoize } from 'typescript-memoize';
export class SearchMetadata extends Metadata {
    /** Optional. */
    get created_on() {
        return this.rawMetadata.created_on != null
            ? new DateField(this.rawMetadata.created_on)
            : undefined;
    }
    get file_creation_mtime() {
        return this.rawMetadata.file_creation_mtime != null
            ? new NumberField(this.rawMetadata.file_creation_mtime)
            : undefined;
    }
    get filename() {
        return this.rawMetadata.filename != null
            ? new StringField(this.rawMetadata.filename)
            : undefined;
    }
    get file_basename() {
        return this.rawMetadata.file_basename != null
            ? new StringField(this.rawMetadata.file_basename)
            : undefined;
    }
    /**
     * Computed in processing of FTS API hit.
     */
    get result_in_subfile() {
        return this.rawMetadata.result_in_subfile != null
            ? new BooleanField(this.rawMetadata.result_in_subfile)
            : undefined;
    }
    /** Optional. */
    get query() {
        return this.rawMetadata.query != null
            ? new StringField(this.rawMetadata.query)
            : undefined;
    }
    /**
     * Optional.
     */
    get date_favorited() {
        return this.rawMetadata.date_favorited != null
            ? new DateField(this.rawMetadata.date_favorited)
            : undefined;
    }
    /**
     * Optional.
     */
    get updated_on() {
        return this.rawMetadata.updated_on != null
            ? new DateField(this.rawMetadata.updated_on)
            : undefined;
    }
    /**
     * Optional. Only on some TV hits.
     */
    get ad_id() {
        return this.rawMetadata.ad_id != null
            ? new StringField(this.rawMetadata.ad_id)
            : undefined;
    }
    /**
     * Optional. Only on some TV hits.
     */
    get factcheck() {
        return this.rawMetadata.factcheck != null
            ? new StringField(this.rawMetadata.factcheck)
            : undefined;
    }
    /**
     * Optional. Only on some TV hits.
     */
    get is_clip() {
        return this.rawMetadata.clip != null
            ? new BooleanField(this.rawMetadata.clip)
            : undefined;
    }
    /**
     * Optional. Only on TV hits.
     */
    get num_clips() {
        return this.rawMetadata.nclips != null
            ? new NumberField(this.rawMetadata.nclips)
            : undefined;
    }
    /**
     * Optional.
     */
    get __href__() {
        return this.rawMetadata.__href__ != null
            ? new StringField(this.rawMetadata.__href__)
            : undefined;
    }
    /**
     * Optional.
     */
    get __img__() {
        return this.rawMetadata.__img__ != null
            ? new StringField(this.rawMetadata.__img__)
            : undefined;
    }
}
__decorate([
    Memoize()
], SearchMetadata.prototype, "created_on", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "file_creation_mtime", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "filename", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "file_basename", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "result_in_subfile", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "query", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "date_favorited", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "updated_on", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "ad_id", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "factcheck", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "is_clip", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "num_clips", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "__href__", null);
__decorate([
    Memoize()
], SearchMetadata.prototype, "__img__", null);
//# sourceMappingURL=search-metadata.js.map