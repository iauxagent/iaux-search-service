import { expect } from '@open-wc/testing';
import { ExtraInfo } from '../../src/responses/extra-info';
import { Metadata } from '@internetarchive/iaux-item-metadata';
describe('ExtraInfo', () => {
    it('constructs item extra info from json', () => {
        const json = {
            item_size: 123,
        };
        const extraInfo = new ExtraInfo(json);
        expect(extraInfo).to.be.instanceOf(ExtraInfo);
        expect(extraInfo.rawResponse).to.deep.equal(json);
        expect(extraInfo.public_metadata).to.be.undefined;
    });
    it('constructs public_metadata from json', () => {
        var _a, _b, _c, _d;
        const json = {
            public_metadata: {
                title: 'Test Item',
                description: 'This is a test item',
            },
        };
        const extraInfo = new ExtraInfo(json);
        expect(extraInfo.public_metadata).to.be.instanceOf(Metadata);
        expect((_b = (_a = extraInfo.public_metadata) === null || _a === void 0 ? void 0 : _a.title) === null || _b === void 0 ? void 0 : _b.value).to.equal('Test Item');
        expect((_d = (_c = extraInfo.public_metadata) === null || _c === void 0 ? void 0 : _c.description) === null || _d === void 0 ? void 0 : _d.value).to.equal('This is a test item');
    });
    it('constructs reviews from json', () => {
        var _a, _b, _c, _d;
        const json = {
            reviews_metadata: [
                {
                    reviewbody: 'Foo',
                    stars: '5',
                    reviewtitle: 'Bar!',
                },
            ],
        };
        const extraInfo = new ExtraInfo(json);
        expect((_a = extraInfo.reviews_metadata) === null || _a === void 0 ? void 0 : _a.length).to.equal(1);
        expect((_b = extraInfo.reviews_metadata) === null || _b === void 0 ? void 0 : _b[0].stars).to.equal(5);
        expect((_c = extraInfo.reviews_metadata) === null || _c === void 0 ? void 0 : _c[0].reviewtitle).to.equal('Bar!');
        expect((_d = extraInfo.reviews_metadata) === null || _d === void 0 ? void 0 : _d[0].reviewbody).to.equal('Foo');
    });
    it('returns empty reviews array if none provided', () => {
        const json = {};
        const extraInfo = new ExtraInfo(json);
        expect(extraInfo.reviews_metadata).to.deep.equal([]);
    });
    it('constructs complete extra info object from json', () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        const json = {
            item_size: 123,
            public_metadata: {
                title: 'Test Item',
                description: 'This is a test item',
            },
            files_count: 5,
            month: 2,
            week: 3,
            downloads: 100,
            num_favorites: 10,
            title_message: 'foo',
            primary_collection: 'bar',
            thumbnail_url: 'http://example.com/thumbnail.jpg',
            num_reviews: 1,
            part_of: ['beep', 'boop'],
            speech_vs_music_asr_metadata: [
                {
                    end: 243,
                    id: 1,
                    is_music: false,
                    start: 0,
                    text: 'Fee fi fo fum',
                },
            ],
            reviews_metadata: [
                {
                    reviewbody: 'Foo',
                    stars: '5',
                    reviewtitle: 'Bar!',
                    reviewer_account_status: 'ok',
                },
            ],
            uploader_details: {
                screen_name: 'uploader123',
                useritem: 'user123',
                is_archivist: true,
            },
        };
        const extraInfo = new ExtraInfo(json);
        expect(extraInfo.rawResponse).to.deep.equal(json);
        expect(extraInfo.public_metadata).to.be.instanceOf(Metadata);
        expect((_b = (_a = extraInfo.public_metadata) === null || _a === void 0 ? void 0 : _a.title) === null || _b === void 0 ? void 0 : _b.value).to.equal('Test Item');
        expect((_d = (_c = extraInfo.public_metadata) === null || _c === void 0 ? void 0 : _c.description) === null || _d === void 0 ? void 0 : _d.value).to.equal('This is a test item');
        expect(extraInfo.item_size).to.equal(123);
        expect((_e = extraInfo.uploader_details) === null || _e === void 0 ? void 0 : _e.screen_name).to.equal('uploader123');
        expect((_f = extraInfo.uploader_details) === null || _f === void 0 ? void 0 : _f.useritem).to.equal('user123');
        expect((_g = extraInfo.uploader_details) === null || _g === void 0 ? void 0 : _g.is_archivist).to.equal(true);
        expect(extraInfo.files_count).to.equal(5);
        expect(extraInfo.month).to.equal(2);
        expect(extraInfo.week).to.equal(3);
        expect(extraInfo.downloads).to.equal(100);
        expect(extraInfo.num_favorites).to.equal(10);
        expect(extraInfo.title_message).to.equal('foo');
        expect(extraInfo.primary_collection).to.equal('bar');
        expect(extraInfo.thumbnail_url).to.equal('http://example.com/thumbnail.jpg');
        expect(extraInfo.num_reviews).to.equal(1);
        expect(extraInfo.part_of).to.deep.equal(['beep', 'boop']);
        expect((_h = extraInfo.reviews_metadata) === null || _h === void 0 ? void 0 : _h.length).to.equal(1);
        expect((_j = extraInfo.reviews_metadata) === null || _j === void 0 ? void 0 : _j[0].reviewbody).to.equal('Foo');
        expect((_k = extraInfo.reviews_metadata) === null || _k === void 0 ? void 0 : _k[0].stars).to.equal(5);
        expect((_l = extraInfo.reviews_metadata) === null || _l === void 0 ? void 0 : _l[0].reviewtitle).to.equal('Bar!');
        expect((_m = extraInfo.reviews_metadata) === null || _m === void 0 ? void 0 : _m[0].reviewer_account_status).to.equal('ok');
        expect((_o = extraInfo.speech_vs_music_asr_metadata) === null || _o === void 0 ? void 0 : _o.length).to.equal(1);
        expect((_p = extraInfo.speech_vs_music_asr_metadata) === null || _p === void 0 ? void 0 : _p[0]).to.deep.equal({
            end: 243,
            id: 1,
            is_music: false,
            start: 0,
            text: 'Fee fi fo fum',
        });
    });
});
//# sourceMappingURL=extra-info.test.js.map