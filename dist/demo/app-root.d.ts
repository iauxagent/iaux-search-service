import { LitElement, TemplateResult, CSSResult } from 'lit';
import './item-detail-query';
import './search-query';
export declare class AppRoot extends LitElement {
    private searchServiceUrlOptions?;
    private queryType;
    private searchService;
    private initSearchServiceUrlOptions;
    /** @inheritdoc */
    render(): TemplateResult;
    onQueryTypeChange(event: Event): void;
    private get itemTemplate();
    private get searchTemplate();
    static get styles(): CSSResult;
}
