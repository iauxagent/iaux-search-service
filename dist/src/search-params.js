/**
 * Enumerates the possible contraints that may be imposed on search results
 * by filter params.
 */
export var FilterConstraint;
(function (FilterConstraint) {
    /**
     * Specifies that all results must include _at least one of_ the values constrained
     * with INCLUDE for this field.
     *
     * For instance, `{ subject: { baseball: INCLUDE, basketball: INCLUDE } }` specifies
     * that only results containing _either_ `baseball` _or_ `basketball` as a subject
     * should be returned.
     */
    FilterConstraint["INCLUDE"] = "inc";
    /**
     * Specifies that all results must _not_ include the given value for this field.
     *
     * For instance, `{ subject: { baseball: EXCLUDE, basketball: EXCLUDE } }` specifies
     * that only results containing _neither_ `baseball` _nor_ `basketball` as a subject
     * should be returned.
     */
    FilterConstraint["EXCLUDE"] = "exc";
    /**
     * Imposes a strict lower bound on numeric values for the current field.
     * All returned hits must have a value for this field that is greater than the one
     * specified by this filter.
     *
     * This only makes sense for numeric fields like `year`.
     * Note that `GREATER_THAN` is not supported by the FTS engine, for which it is
     * coerced to `GREATER_OR_EQUAL`.
     */
    FilterConstraint["GREATER_THAN"] = "gt";
    /**
     * Imposes a non-strict lower bound on numeric values for the current field.
     * All returned hits must have a value for this field that is greater than or equal
     * to the one specified by this filter.
     *
     * This only makes sense for numeric fields like `year`.
     */
    FilterConstraint["GREATER_OR_EQUAL"] = "gte";
    /**
     * Imposes a strict upper bound on numeric values for the current field.
     * All returned hits must have a value for this field that is less than the one
     * specified by this filter.
     *
     * This only makes sense for numeric fields like `year`.
     * Note that `LESS_THAN` is not supported by the FTS engine, for which it is
     * coerced to `LESS_OR_EQUAL`.
     */
    FilterConstraint["LESS_THAN"] = "lt";
    /**
     * Imposes a non-strict upper bound on numeric values for the current field.
     * All returned hits must have a value for this field that is less than or equal
     * to the one specified by this filter.
     *
     * This only makes sense for numeric fields like `year`.
     */
    FilterConstraint["LESS_OR_EQUAL"] = "lte";
})(FilterConstraint || (FilterConstraint = {}));
//# sourceMappingURL=search-params.js.map