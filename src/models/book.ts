import { IHasId } from "./library";
export interface IBook extends IHasId {
  title: string;
  author: string;
  year: number;
  isBorrowed: boolean;
  borrowedBy?: string; 
}

export class Book implements IBook {
  constructor(
    public id: string,
    public title: string,
    public author: string,
    public year: number,
    public isBorrowed = false,
    public borrowedBy?: string
  ) {}

  getId() { return this.id; }
  getTitle() { return this.title; }
  getAuthor() { return this.author; }
  getYear() { return this.year; }

  borrow(userId: string) {
    this.isBorrowed = true;
    this.borrowedBy = userId;
  }

  giveBack() {
    this.isBorrowed = false;
    this.borrowedBy = undefined;
  }
}

export namespace Models {
  export type BookType = IBook;
  export const BookClass = Book;
}
