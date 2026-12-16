import { DateParser } from '@internetarchive/field-parsers';
import { expect } from '@open-wc/testing';
import { ItemHit } from '../../../src/models/hit-types/item-hit';
import { DateField } from '@internetarchive/iaux-item-metadata';
const fieldNames = [
    'identifier',
    'addeddate',
    'avg_rating',
    'collection',
    'collection_files_count',
    'collection_size',
    'creator',
    'date',
    'description',
    'downloads',
    'files_count',
    'genre',
    'indexflag',
    'issue',
    'item_count',
    'item_size',
    'lending___available_to_borrow',
    'lending___available_to_browse',
    'lending___available_to_waitlist',
    'lending___status',
    'language',
    'licenseurl',
    'mediatype',
    'month',
    'noindex',
    'num_favorites',
    'num_reviews',
    'publicdate',
    'reviewdate',
    'source',
    'subject',
    'title',
    'type',
    'volume',
    'week',
    'year',
];
describe('ItemHit', () => {
    it('constructs basic item hit', () => {
        const hit = new ItemHit({ fields: {} });
        expect(hit.rawMetadata).to.deep.equal({ fields: {} });
        // Small selection of fields
        expect(hit.creator).to.be.undefined;
        expect(hit.date).to.be.undefined;
        expect(hit.description).to.be.undefined;
        expect(hit.subject).to.be.undefined;
        expect(hit.title).to.be.undefined;
    });
    it('handles missing data gracefully', () => {
        const hit = new ItemHit({});
        for (const key of fieldNames) {
            expect(hit[key]).to.be.undefined;
        }
    });
    it('handles incomplete field data gracefully', () => {
        const hit = new ItemHit({ fields: {} });
        for (const key of fieldNames) {
            expect(hit[key]).to.be.undefined;
        }
    });
    it('constructs item hit with partial fields', () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w;
        const json = {
            fields: {
                identifier: 'foo',
                title: 'foo-title',
                description: 'foo-description',
                subject: ['foo-subject1', 'foo-subject2'],
                creator: ['foo-creator'],
                collection: ['foo-collection'],
                date: '2011-07-20T00:00:00Z',
                year: 2011,
                mediatype: 'movies',
                item_size: 123456,
                files_count: 5,
                downloads: 123,
                week: 2,
                month: 15,
                indexflag: ['index', 'nonoindex'],
                lending___available_to_borrow: false,
                lending___available_to_browse: false,
                lending___available_to_waitlist: false,
            },
            highlight: null,
            _score: 1,
        };
        const hit = new ItemHit(json);
        expect(hit.rawMetadata).to.deep.equal(json);
        expect(hit.identifier).to.equal(json.fields.identifier);
        // Ensure all existing fields are present
        for (const key of Object.keys(json.fields)) {
            if (key === 'identifier')
                continue;
            const fieldName = key;
            if (Array.isArray(json.fields[fieldName])) {
                expect((_a = hit[fieldName]) === null || _a === void 0 ? void 0 : _a.values).to.deep.equal(json.fields[fieldName]);
            }
            else if (hit[fieldName] instanceof DateField) {
                expect((_b = hit[fieldName]) === null || _b === void 0 ? void 0 : _b.value).to.deep.equal(DateParser.shared.parseValue(json.fields[fieldName].toString()));
            }
            else {
                expect((_c = hit[fieldName]) === null || _c === void 0 ? void 0 : _c.value).to.equal(json.fields[fieldName]);
            }
        }
        expect((_d = hit.addeddate) === null || _d === void 0 ? void 0 : _d.value).to.be.undefined;
        expect((_e = hit.avg_rating) === null || _e === void 0 ? void 0 : _e.value).to.be.undefined;
        expect((_f = hit.collection_files_count) === null || _f === void 0 ? void 0 : _f.value).to.be.undefined;
        expect((_g = hit.collection_size) === null || _g === void 0 ? void 0 : _g.value).to.be.undefined;
        expect((_h = hit.issue) === null || _h === void 0 ? void 0 : _h.value).to.be.undefined;
        expect((_j = hit.item_count) === null || _j === void 0 ? void 0 : _j.value).to.be.undefined;
        expect((_k = hit.genre) === null || _k === void 0 ? void 0 : _k.value).to.be.undefined;
        expect((_l = hit.language) === null || _l === void 0 ? void 0 : _l.value).to.be.undefined;
        expect((_m = hit.lending___status) === null || _m === void 0 ? void 0 : _m.value).to.be.undefined;
        expect((_o = hit.licenseurl) === null || _o === void 0 ? void 0 : _o.value).to.be.undefined;
        expect((_p = hit.noindex) === null || _p === void 0 ? void 0 : _p.value).to.be.undefined;
        expect((_q = hit.num_favorites) === null || _q === void 0 ? void 0 : _q.value).to.be.undefined;
        expect((_r = hit.num_reviews) === null || _r === void 0 ? void 0 : _r.value).to.be.undefined;
        expect((_s = hit.publicdate) === null || _s === void 0 ? void 0 : _s.value).to.be.undefined;
        expect((_t = hit.reviewdate) === null || _t === void 0 ? void 0 : _t.value).to.be.undefined;
        expect((_u = hit.source) === null || _u === void 0 ? void 0 : _u.value).to.be.undefined;
        expect((_v = hit.type) === null || _v === void 0 ? void 0 : _v.value).to.be.undefined;
        expect((_w = hit.volume) === null || _w === void 0 ? void 0 : _w.value).to.be.undefined;
    });
    it('constructs item hit with all fields', () => {
        var _a, _b, _c;
        const json = {
            fields: {
                identifier: 'foo',
                title: 'foo-title',
                description: 'foo-description',
                subject: ['foo-subject1', 'foo-subject2'],
                creator: ['foo-creator'],
                collection: ['foo-collection'],
                date: '2011-07-20T00:00:00Z',
                year: 2011,
                mediatype: 'movies',
                item_size: 123456,
                files_count: 5,
                downloads: 123,
                week: 2,
                month: 11,
                indexflag: ['index', 'nonoindex'],
                lending___available_to_borrow: false,
                lending___available_to_browse: false,
                lending___available_to_waitlist: false,
                lending___status: 'foo-status',
                addeddate: '2011-07-20T00:00:00Z',
                avg_rating: 3,
                collection_files_count: 124,
                collection_size: 125,
                genre: 'foo-genre',
                issue: 'foo-issue',
                item_count: 0,
                language: 'foo-language',
                licenseurl: 'foo-license',
                noindex: true,
                num_favorites: 126,
                num_reviews: 127,
                publicdate: '2011-07-20T00:00:00Z',
                reviewdate: '2011-07-20T00:00:00Z',
                source: 'foo-source',
                type: 'foo-type',
                volume: 'foo-volume',
            },
            highlight: null,
            _score: 1,
        };
        const hit = new ItemHit(json);
        expect(hit.rawMetadata).to.deep.equal(json);
        expect(hit.identifier).to.equal(json.fields.identifier);
        // Ensure all existing fields are present
        for (const key of Object.keys(json.fields)) {
            if (key === 'identifier')
                continue;
            const fieldName = key;
            if (Array.isArray(json.fields[fieldName])) {
                expect((_a = hit[fieldName]) === null || _a === void 0 ? void 0 : _a.values).to.deep.equal(json.fields[fieldName], fieldName);
            }
            else if (hit[fieldName] instanceof DateField) {
                expect((_b = hit[fieldName]) === null || _b === void 0 ? void 0 : _b.value).to.deep.equal(DateParser.shared.parseValue(json.fields[fieldName].toString()), fieldName);
            }
            else {
                expect((_c = hit[fieldName]) === null || _c === void 0 ? void 0 : _c.value).to.equal(json.fields[fieldName], fieldName);
            }
        }
    });
    it('correctly parses falsey boolean/numeric fields', () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
        const json = {
            fields: {
                identifier: 'foo',
                lending___available_to_borrow: false,
                lending___available_to_browse: false,
                lending___available_to_waitlist: false,
                noindex: false,
                item_size: 0,
                files_count: 0,
                downloads: 0,
                week: 0,
                month: 0,
                year: 0,
                avg_rating: 0,
                collection_files_count: 0,
                collection_size: 0,
                item_count: 0,
                num_favorites: 0,
                num_reviews: 0,
            },
            highlight: null,
            _score: 0,
        };
        const hit = new ItemHit(json);
        expect((_a = hit.lending___available_to_borrow) === null || _a === void 0 ? void 0 : _a.value).to.be.false;
        expect((_b = hit.lending___available_to_browse) === null || _b === void 0 ? void 0 : _b.value).to.be.false;
        expect((_c = hit.lending___available_to_waitlist) === null || _c === void 0 ? void 0 : _c.value).to.be.false;
        expect((_d = hit.noindex) === null || _d === void 0 ? void 0 : _d.value).to.be.false;
        expect((_e = hit.item_size) === null || _e === void 0 ? void 0 : _e.value).to.equal(0);
        expect((_f = hit.files_count) === null || _f === void 0 ? void 0 : _f.value).to.equal(0);
        expect((_g = hit.downloads) === null || _g === void 0 ? void 0 : _g.value).to.equal(0);
        expect((_h = hit.week) === null || _h === void 0 ? void 0 : _h.value).to.equal(0);
        expect((_j = hit.month) === null || _j === void 0 ? void 0 : _j.value).to.equal(0);
        expect((_k = hit.year) === null || _k === void 0 ? void 0 : _k.value).to.equal(0);
        expect((_l = hit.avg_rating) === null || _l === void 0 ? void 0 : _l.value).to.equal(0);
        expect((_m = hit.collection_files_count) === null || _m === void 0 ? void 0 : _m.value).to.equal(0);
        expect((_o = hit.collection_size) === null || _o === void 0 ? void 0 : _o.value).to.equal(0);
        expect((_p = hit.item_count) === null || _p === void 0 ? void 0 : _p.value).to.equal(0);
        expect((_q = hit.num_favorites) === null || _q === void 0 ? void 0 : _q.value).to.equal(0);
        expect((_r = hit.num_reviews) === null || _r === void 0 ? void 0 : _r.value).to.equal(0);
    });
    it('correctly creates Review objects', () => {
        var _a, _b, _c, _d, _e, _f;
        const json = {
            fields: {
                identifier: 'foo',
            },
            review: {
                reviewbody: 'foo bar baz',
                reviewtitle: 'Foo Bar',
                reviewer: 'Baz Quux',
                reviewer_itemname: '@bazquux',
                reviewdate: '2010-01-02 03:04:05',
                createdate: '2011-02-03 04:05:06',
                stars: '5',
                __href__: 'https://example.com?reviewid=123',
            },
            highlight: null,
            _score: 1,
        };
        const hit = new ItemHit(json);
        expect(hit.review).to.exist;
        expect((_a = hit.review) === null || _a === void 0 ? void 0 : _a.stars).to.equal(5);
        expect((_b = hit.review) === null || _b === void 0 ? void 0 : _b.reviewdate).to.be.instanceOf(Date);
        expect((_d = (_c = hit.review) === null || _c === void 0 ? void 0 : _c.reviewdate) === null || _d === void 0 ? void 0 : _d.getTime()).to.equal(new Date('2010-01-02 03:04:05').getTime());
        expect((_e = hit.review) === null || _e === void 0 ? void 0 : _e.createdate).to.be.instanceOf(Date);
        expect((_f = hit.review) === null || _f === void 0 ? void 0 : _f.__href__).to.equal('https://example.com?reviewid=123');
    });
    it('correctly does not have review if one not provided', () => {
        const json = {
            fields: {
                identifier: 'foo',
            },
            highlight: null,
            _score: 1,
        };
        const hit = new ItemHit(json);
        expect(hit.review).to.be.undefined;
    });
});
//# sourceMappingURL=item-hit.test.js.map