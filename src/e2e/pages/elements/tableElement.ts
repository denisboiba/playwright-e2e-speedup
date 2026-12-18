import { Page, Locator, expect } from '@playwright/test';
import { COLUMN_ID_MAP, ColumnLabels, PaginatorItemsAmount, SharedSelectors, SortColors } from '../../support/constants/selectors';
import { TableRowData, ColumnType, SortOrder, ParsedCellValue } from '../../support/types/table';
import { parseCellValue } from '../../support/utils/TableSorting';
import { PaginationElement } from './paginationElement';

export class TableElement {
  readonly page: Page;
  readonly rootLocator: Locator;
  readonly pagination: PaginationElement;
  readonly table: Locator;
  readonly thead: Locator;
  readonly tbody: Locator;

  private static readonly COLUMN_KEYS = Object.values(COLUMN_ID_MAP);
  private static readonly TRAVERSAL_PAGE_SIZE = parseInt(PaginatorItemsAmount.Fifty, 10);

  constructor(page: Page, rootLocator: Locator, pagination: PaginationElement) {
    this.page = page;
    this.rootLocator = rootLocator;
    this.pagination = pagination;
    this.table = this.rootLocator.locator('dsy-table');
    this.thead = this.table.locator('thead');
    this.tbody = this.table.locator('tbody');
  }

  private getCellSelector(rowIndex: number, columnKey: string): string {
    return `[slot="cell-${rowIndex}-${columnKey}"]`;
  }

  private getColumnCellsSelector(columnKey: string): string {
    return `[slot^="cell-"][slot$="-${columnKey}"]`;
  }

  private getTbodyColumnCellsSelector(columnKey: string): string {
    return `dsy-cell[id^="cell-"][id$="-${columnKey}"]`;
  }

  getHeaderCell(columnName: string) {
    return this.thead.locator(`dsy-cell#header-${columnName}`);
  }

  getRow(rowIndex: number) {
    return this.tbody.locator(`tr#row-${rowIndex}`);
  }

  async getRowCount() {
    return await this.tbody.locator('tr[id^="row-"]').count();
  }

  getCellLocator(rowIndex: number, columnName: string) {
    return this.getRow(rowIndex).locator(`dsy-cell#cell-${rowIndex}-${columnName}`);
  }

  async getCellValue(rowIndex: number, columnName: string) {
    const value = await this.getCellLocator(rowIndex, columnName).getAttribute('value');
    return value ?? '';
  }

  async clickRowAction(rowIndex: number) {
    await this.getCellLocator(rowIndex, 'action').locator(SharedSelectors.BUTTON).click();
  }

  async clickHeaderSort(columnId: string): Promise<void> {
    const sortBtn = this.page.locator(`div[slot="header-${columnId}"] .table-header__sort-icon`);
    await sortBtn.click({ force: true });
  }

  async getHeaderSortIconStyle(columnId: string): Promise<string> {
    const iconBase = this.page.locator(`div[slot="header-${columnId}"] dsy-icon div[part="base"]`);
    const style = await iconBase.getAttribute('style').catch(() => null);
    return style || '';
  }

  async sortBy(columnId: string, order: SortOrder) {
    const expectedColor = order === 'ascending' ? SortColors.DESCENDING : SortColors.ASCENDING;
    for (let i = 0; i < 3; i++) {
      const styleBeforeClick = await this.getHeaderSortIconStyle(columnId);
      if (styleBeforeClick.toLowerCase().includes(expectedColor.toLowerCase())) {
        return;
      }
      await this.clickHeaderSort(columnId);
      await expect.poll(() => this.getHeaderSortIconStyle(columnId)).not.toBe(styleBeforeClick);
    }
  }

  async getColumnValues(columnId: string): Promise<string[]> {
    return await this.tbody.locator(this.getTbodyColumnCellsSelector(columnId)).evaluateAll(
      (cells) => cells.map((cell) => cell.getAttribute('value') ?? '')
    );
  }

  async getColumnTexts(columnKey: string): Promise<string[]> {
    const texts = await this.page.locator(this.getColumnCellsSelector(columnKey)).allInnerTexts();
    return texts.map((text) => text.replace(/\s+/g, ' ').trim());
  }

  async getParsedColumnValues(columnId: string, type: ColumnType): Promise<ParsedCellValue[]> {
    const values = await this.getColumnValues(columnId);
    return values.map((value) => parseCellValue(value, type));
  }

  async getRowIndexByColumnValue(columnKey: string, searchValue: string): Promise<number> {
    const locators = this.page.locator(this.getColumnCellsSelector(columnKey));
    const count = await locators.count();

    for (let i = 0; i < count; i++) {
      const text = await locators.nth(i).innerText();
      if (text.trim().toLowerCase() === searchValue.trim().toLowerCase()) {
        return i;
      }
    }
    throw new Error(`Row with column "${columnKey}" matching value "${searchValue}" was not found`);
  }

  private async findRowIndexOnCurrentPage(columnKey: string, isMatch: (cellText: string) => boolean): Promise<number> {
    const locators = this.page.locator(this.getColumnCellsSelector(columnKey));
    await locators.first().waitFor({ state: 'attached', timeout: 5000 }).catch(() => { });
    const texts = await locators.evaluateAll((cells) => cells.map((cell) => cell.textContent ?? ''));
    return texts.findIndex((text) => isMatch(text.replace(/\s+/g, ' ').trim()));
  }

  async getRowDataByIndex(rowIndex: number): Promise<Partial<TableRowData>> {
    const rowData: Record<string, string> = {};
    for (const key of TableElement.COLUMN_KEYS) {
      const cellLocator = this.page.locator(this.getCellSelector(rowIndex, key));
      const text = await cellLocator.innerText().catch(() => '');
      rowData[key] = text.replace(/\s+/g, ' ').trim();
    }
    return rowData as unknown as TableRowData;
  }

  async findRowIndexAcrossPages(columnKey: string, searchValue: string): Promise<number> {
    const expected = searchValue.replace(/\s+/g, ' ').trim().toLowerCase();
    return await this.findRowIndexAcrossPagesBy(
      columnKey,
      (cellText) => cellText.toLowerCase().includes(expected),
      `matching value "${searchValue}"`
    );
  }

  private async enlargePageForTraversal(): Promise<void> {
    await this.pagination.selectItemsPerPage(PaginatorItemsAmount.Fifty);
    const expectedRows = Math.min(TableElement.TRAVERSAL_PAGE_SIZE, await this.pagination.getTotalElementsCount());
    await expect.poll(() => this.getRowCount()).toBe(expectedRows);
  }

  async findRowIndexAcrossPagesBy(columnKey: string, isMatch: (cellText: string) => boolean, description: string): Promise<number> {
    const eventDateKey = COLUMN_ID_MAP[ColumnLabels.EVENT_DATE];
    let pageEnlarged = false;
    while (true) {
      const rowIndex = await this.findRowIndexOnCurrentPage(columnKey, isMatch);
      if (rowIndex !== -1) {
        return rowIndex;
      }
      if (await this.pagination.nextPageButton.count() === 0) {
        if (await this.pagination.pageCards.count() > 1) {
          throw new Error('Next page button was not found while the table has several pages');
        }
        break;
      }
      if (await this.pagination.isNextButtonDisabled()) {
        break;
      }
      if (!pageEnlarged && await this.getRowCount() < TableElement.TRAVERSAL_PAGE_SIZE) {
        await this.enlargePageForTraversal();
        pageEnlarged = true;
        continue;
      }
      const eventDatesBefore = await this.getColumnValues(eventDateKey);
      await this.pagination.goToNextPage();
      await expect.poll(() => this.getColumnValues(eventDateKey)).not.toEqual(eventDatesBefore);
    }
    throw new Error(`Row with column "${columnKey}" ${description} was not found across all pages`);
  }

  async getRowDataByValueAcrossPages(columnKey: string, searchValue: string): Promise<Partial<TableRowData>> {
    const rowIndex = await this.findRowIndexAcrossPages(columnKey, searchValue);
    return await this.getRowDataByIndex(rowIndex);
  }

  async clickCellButtonAcrossPages(searchColumnKey: string, searchValue: string, targetColumnKey: string = searchColumnKey): Promise<void> {
    const rowIndex = await this.findRowIndexAcrossPages(searchColumnKey, searchValue);
    await this.clickCellButton(rowIndex, targetColumnKey);
  }

  async clickCellButtonAcrossPagesBy(searchColumnKey: string, isMatch: (cellText: string) => boolean, description: string, targetColumnKey: string = searchColumnKey): Promise<void> {
    const rowIndex = await this.findRowIndexAcrossPagesBy(searchColumnKey, isMatch, description);
    await this.clickCellButton(rowIndex, targetColumnKey);
  }

  private async clickCellButton(rowIndex: number, columnKey: string): Promise<void> {
    const cellLocator = this.page.locator(this.getCellSelector(rowIndex, columnKey));
    await cellLocator.locator(SharedSelectors.BUTTON).click();
  }
}
