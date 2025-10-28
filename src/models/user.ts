import { IHasId } from "./library";

export interface IUser extends IHasId {
  name: string;
  email?: string;
  borrowedBookIds: string[]; 
}

export class User implements IUser {
  constructor(
    public id: string, 
    public name: string,
    public email: string | undefined = undefined,
    public borrowedBookIds: string[] = []
  ) {}

  getId() { return this.id; }
  getName() { return this.name; }

  canBorrowMore(): boolean {
    return this.borrowedBookIds.length < 3;
  }

  borrowBook(bookId: string) {
    if (!this.borrowedBookIds.includes(bookId)) this.borrowedBookIds.push(bookId);
  }

  returnBook(bookId: string) {
    this.borrowedBookIds = this.borrowedBookIds.filter(id => id !== bookId);
  }
}

export namespace Models {
  export type UserType = IUser;
  export const UserClass = User;
}
