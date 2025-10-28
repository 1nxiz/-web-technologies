describe("Helper Functions", function () {
  const { expect } = require("chai");
  const { generateId, yearIsValid, isNumericString, paginate } = require("../src/utils/helpers");

  it("should generate unique id", function () {
    const a = generateId();
    const b = generateId();
    expect(a).to.not.equal(b);
  });

  it("should validate correct year", function () {
    expect(yearIsValid(2024)).to.be.true;
    expect(yearIsValid(999)).to.be.false;
  });

  it("should validate numeric strings", function () {
    expect(isNumericString("123")).to.be.true;
    expect(isNumericString("abc")).to.be.false;
  });

  it("should paginate items correctly", function () {
    const arr = [1, 2, 3, 4, 5, 6];
    expect(paginate(arr, 2, 2)).to.deep.equal([3, 4]);
  });
});
