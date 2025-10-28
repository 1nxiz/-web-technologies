export interface IHasId {
  id: string;
}

export class Library<T extends IHasId> {
  private items: T[];

  constructor(initial: T[] = []) {
    this.items = [...initial];
  }

  add(item: T): void {
    this.items.push(item);
  }

  remove(id: string): void {
    this.items = this.items.filter(i => i.id !== id);
  }

  findById(id: string): T | undefined {
    return this.items.find(i => i.id === id);
  }

  find(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  getAll(): T[] {
    return [...this.items];
  }

  setAll(items: T[]) {
    this.items = [...items];
  }
}

export namespace Collections {
  export type LibraryType<T extends IHasId> = Library<T>;
}
