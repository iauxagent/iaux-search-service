import { __decorate } from "tslib";
import { Memoize } from 'typescript-memoize';
export var AggregationSortType;
(function (AggregationSortType) {
    /**
     * Sort descending numerically by count/frequency
     */
    AggregationSortType[AggregationSortType["COUNT"] = 0] = "COUNT";
    /**
     * Sort ascending alphabetically by key
     */
    AggregationSortType[AggregationSortType["ALPHABETICAL"] = 1] = "ALPHABETICAL";
    /**
     * Sort descending numerically by key
     */
    AggregationSortType[AggregationSortType["NUMERIC"] = 2] = "NUMERIC";
})(AggregationSortType || (AggregationSortType = {}));
/**
 * Aggregations are the datasource for facets and histograms
 */
export class Aggregation {
    constructor(options) {
        this.buckets = options.buckets;
        this.first_bucket_key = options.first_bucket_key;
        this.last_bucket_key = options.last_bucket_key;
        this.number_buckets = options.number_buckets;
        this.interval = options.interval;
        this.first_bucket_year = options.first_bucket_year;
        this.first_bucket_month = options.first_bucket_month;
        this.last_bucket_year = options.last_bucket_year;
        this.last_bucket_month = options.last_bucket_month;
        this.interval_in_months = options.interval_in_months;
    }
    /**
     * Returns a sorted copy of this aggregation's buckets, according to the given sort option.
     * This method is memoized and repeat calls should not incur a performance cost for a given
     * sort type after the first such call per instance.
     *
     * Purely numeric buckets (e.g., year_histogram) are not sorted by this method and are
     * returned as-is.
     *
     * @param sortType What to sort the buckets on.
     * Accepted values are:
     *  - `AggregationSortType.COUNT` (descending order)
     *  - `AggregationSortType.ALPHABETICAL` (ascending order)
     *  - `AggregationSortType.NUMERIC` (descending order)
     */
    getSortedBuckets(sortType) {
        const copiedBuckets = [...this.buckets];
        // Don't apply sorts to number[] aggregations (like year_histogram).
        // Note this _doesn't_ apply to ordinary year aggregations, which have
        // keyed buckets just like most other facet types.
        // Assumption here is that all the buckets have the same type as the
        // first bucket (which should be true in principle).
        if (this.isRawNumberBuckets(copiedBuckets)) {
            return copiedBuckets;
        }
        // Default locale & collation options
        const collator = new Intl.Collator();
        switch (sortType) {
            case AggregationSortType.ALPHABETICAL:
                return copiedBuckets.sort((a, b) => {
                    return collator.compare(a.key.toString(), b.key.toString());
                });
            case AggregationSortType.NUMERIC:
                return copiedBuckets.sort((a, b) => {
                    return Number(b.key) - Number(a.key);
                });
            case AggregationSortType.COUNT:
            default:
                // Sorted by count by default
                return copiedBuckets;
        }
    }
    /**
     * Type guard for number[] buckets, since the buckets provided by the PPS
     * may be either keyed objects or just an array of numbers. Currently only
     * `year_histogram` facets are of the latter type.
     */
    isRawNumberBuckets(buckets) {
        return typeof buckets[0] === 'number';
    }
}
__decorate([
    Memoize()
], Aggregation.prototype, "getSortedBuckets", null);
//# sourceMappingURL=aggregation.js.map