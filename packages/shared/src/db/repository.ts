export type Pagination = {
  page: number;
  limit: number;
};

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
};

export abstract class BaseRepository<T extends { id: string }> {
  protected abstract readonly tableName: string;

  protected paginate(items: T[], { page, limit }: Pagination): PaginatedResult<T> {
    const start = (page - 1) * limit;
    const slice = items.slice(start, start + limit);
    return { items: slice, total: items.length, page, limit };
  }
}
