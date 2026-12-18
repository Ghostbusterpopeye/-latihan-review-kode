const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const {
  getAdminPassword,
  getRegisteredUsers,
  calculateTotalPrice,
  calculateDiscountedPrice,
  calculateOrderTotal,
} = require("../src/legacyReview");

describe("legacyReview refactored module", () => {
  it("calculateTotalPrice returns quantity * unitPrice for positive quantity", () => {
    assert.equal(calculateTotalPrice(3, 15000), 45000);
  });

  it("calculateTotalPrice returns 0 when quantity <= 0", () => {
    assert.equal(calculateTotalPrice(0, 15000), 0);
    assert.equal(calculateTotalPrice(-2, 15000), 0);
  });

  it("calculateTotalPrice throws on invalid input", () => {
    assert.throws(() => calculateTotalPrice("3", 15000), TypeError);
    assert.throws(() => calculateTotalPrice(3, -100), RangeError);
  });

  it("calculateDiscountedPrice applies valid percentage discount", () => {
    assert.equal(calculateDiscountedPrice(100000, 20), 80000);
    assert.equal(calculateDiscountedPrice(50000, 0), 50000);
    assert.equal(calculateDiscountedPrice(50000, 100), 0);
  });

  it("calculateDiscountedPrice throws on out-of-range discount", () => {
    assert.throws(() => calculateDiscountedPrice(10000, -5), RangeError);
    assert.throws(() => calculateDiscountedPrice(10000, 120), RangeError);
  });

  it("calculateOrderTotal sums items and applies taxRate", () => {
    const items = [
      { price: 10000, qty: 2 },
      { price: 5000, qty: 3 },
    ];
    assert.equal(calculateOrderTotal(items, 0.1), 38500);
  });

  it("calculateOrderTotal throws on invalid items or taxRate", () => {
    assert.throws(() => calculateOrderTotal(null, 0.1), TypeError);
    assert.throws(() => calculateOrderTotal([], -0.1), RangeError);
  });

  it("getRegisteredUsers returns a shallow copy array", () => {
    const users = getRegisteredUsers();
    assert.deepEqual(users, []);
  });

  it("getAdminPassword reads from environment variable", () => {
    const original = process.env.ADMIN_PASSWORD;
    process.env.ADMIN_PASSWORD = "secure-env-value";
    assert.equal(getAdminPassword(), "secure-env-value");
    if (original === undefined) {
      delete process.env.ADMIN_PASSWORD;
    } else {
      process.env.ADMIN_PASSWORD = original;
    }
  });
});
