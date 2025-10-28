describe("Library Class", function () {
  const { expect } = require("chai");
  const { Library } = require("../src/models/library");

  /** @type {InstanceType<typeof Library>} */
  let library: InstanceType<typeof Library>;

  beforeEach(function () {
    library = new Library([{ id: "1", name: "Book 1" }]);
  });

  it("should add a new item", function () {
    library.add({ id: "2", name: "Book 2" });
    expect(library.getAll()).to.have.lengthOf(2);
  });

  it("should remove an item", function () {
    library.remove("1");
    expect(library.getAll()).to.have.lengthOf(0);
  });

  it("should find an item by id", function () {
    const found = library.findById("1");
    expect(found?.name).to.equal("Book 1");
  });
});
