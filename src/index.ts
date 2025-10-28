import "bootstrap";
import "./styles.scss";
import { showModal } from "./ui/modal";
import { Book } from "./models/book";
import { User } from "./models/user";
import { Library } from "./models/library";
import { Storage } from "./services/storage";
import { AppUI } from "./ui/appUI";
import { generateId, yearIsValid, isNumericString, paginate } from "./utils/helpers";

type AppState = {
  booksLib: Library<Book>;
  usersLib: Library<User>;
};

const appRoot = document.querySelector("#app") as HTMLElement;

const storedBooks = Storage.load<Book[]>("books") || [];
const storedUsers = Storage.load<User[]>("users") || [];

const state: AppState = {
  booksLib: new Library<Book>(storedBooks.map(b => new Book(b.id, b.title, b.author, b.year, b.isBorrowed, b.borrowedBy))),
  usersLib: new Library<User>(storedUsers.map(u => new User(u.id, u.name, u.email, u.borrowedBookIds || [])))
};

let currentPage = 1;
const perPage = 5;

const ui = new AppUI(appRoot, {
  onAddBook: (title, author, year) => {
    if (!title || !author || !year) {
      ui.showAlert("Заповніть усі поля книги!", "danger"); return;
    }
    if (!yearIsValid(year)) {
      ui.showAlert("Рік повинен бути у діапазоні 1000-2099", "danger"); return;
    }
    const book = new Book(generateId(), title, author, year);
    state.booksLib.add(book);
    persist();
    ui.showAlert("Книгу додано!", "success");
    render();
  },

  onAddUser: (name, id, email) => {
    if (!name || !id) { ui.showAlert("Заповніть ім'я та ID користувача!", "danger"); return; }
    if (!isNumericString(id)) { ui.showAlert("ID повинен містити тільки цифри!", "danger"); return; }
    if (state.usersLib.findById(id)) { ui.showAlert("Користувач з таким ID вже існує!", "danger"); return; }
    const user = new User(id, name, email);
    state.usersLib.add(user);
    persist();
    ui.showAlert("Користувача додано!", "success");
    render();
  },

  onBorrow: (bookId, userId) => {
  if (!userId) { ui.showAlert("Оберіть користувача для позички!", "danger"); return; }
  const book = state.booksLib.findById(bookId);
  const user = state.usersLib.findById(userId);
  if (!book || !user) { ui.showAlert("Книга або користувач не знайдені!", "danger"); return; }

  if (book.isBorrowed) {
    showModal("Помилка", "Ця книга вже позичена іншим користувачем.", "OK");
    return;
  }

  if (!user.canBorrowMore()) {
    showModal("Ліміт досягнуто", `Користувач ${user.name} не може позичити більше 3-х книг.`, "Зрозуміло");
    return;
  }

  showModal(
    "Підтвердження позички",
    `Ви впевнені, що хочете позичити книгу <strong>${book.title}</strong> користувачу <strong>${user.name}</strong>?`,
    "Підтвердити",
    () => {
      book.borrow(userId);
      user.borrowBook(bookId);
      persist();
      showModal("Успіх", `Книга <strong>${book.title}</strong> успішно позичена ${user.name}.`, "OK");
      render();
    }
  );
},

onReturn: (bookId) => {
  const book = state.booksLib.findById(bookId);
  if (!book) { ui.showAlert("Книга не знайдена!", "danger"); return; }
  if (!book.isBorrowed) { ui.showAlert("Ця книга не позичена.", "warning"); return; }
  const user = state.usersLib.findById(book.borrowedBy || "");

  showModal(
    "Повернення книги",
    `Повернути книгу <strong>${book.title}</strong>${user ? ` користувачу <strong>${user.name}</strong>` : ""}?`,
    "Повернути",
    () => {
      if (user) user.returnBook(bookId);
      book.giveBack();
      persist();
      showModal("Повернення виконано", `Книга <strong>${book.title}</strong> повернута.`, "OK");
      render();
    }
  );
},

  onDeleteBook: (bookId) => {
    const book = state.booksLib.findById(bookId);
    if (!book) { ui.showAlert("Книга не знайдена!", "danger"); return; }
    if (book.isBorrowed && book.borrowedBy) {
      const user = state.usersLib.findById(book.borrowedBy);
      if (user) user.returnBook(bookId);
    }
    state.booksLib.remove(bookId);
    persist();
    ui.showAlert("Книгу видалено.", "warning");
    render();
  },

  onDeleteUser: (userId) => {
    const user = state.usersLib.findById(userId);
    if (!user) { ui.showAlert("Користувача не знайдено!", "danger"); return; }
    user.borrowedBookIds.forEach(bid => {
      const book = state.booksLib.findById(bid);
      if (book) book.giveBack();
    });
    state.usersLib.remove(userId);
    persist();
    ui.showAlert("Користувача видалено.", "warning");
    render();
  }
});

function persist() {
  Storage.save("books", state.booksLib.getAll());
  Storage.save("users", state.usersLib.getAll());
}

function render() {
  const books = state.booksLib.getAll().filter(b =>
    b.title.toLowerCase().includes(searchQuery) ||
    b.author.toLowerCase().includes(searchQuery)
  );
  ui.render(books, state.usersLib.getAll(), currentPage);
}

document.addEventListener("changePage", (e: any) => {
  currentPage = e.detail;
  render();
});

let searchQuery = "";

document.addEventListener("searchBooks", (e: any) => {
  searchQuery = e.detail.toLowerCase();
  render();
});


render();
