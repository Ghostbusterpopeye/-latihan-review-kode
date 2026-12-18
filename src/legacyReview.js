const PERCENT_DIVISOR = 100;
const MIN_DISCOUNT_PERCENT = 0;
const MAX_DISCOUNT_PERCENT = 100;

const registeredUsers = [];

/**
 * Mengambil password admin dari environment variable agar tidak di-hardcode.
 * @returns {string} Nilai ADMIN_PASSWORD dari environment, atau string kosong jika belum diset.
 */
function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

/**
 * Mengambil salinan daftar pengguna terdaftar.
 * @returns {Array<object>} Salinan array pengguna terdaftar.
 */
function getRegisteredUsers() {
  return [...registeredUsers];
}

/**
 * Menghitung total harga berdasarkan kuantitas dan harga satuan.
 * @param {number} quantity - Jumlah item (harus > 0 untuk hasil positif).
 * @param {number} unitPrice - Harga per item (tidak boleh negatif).
 * @returns {number} Total harga, atau 0 jika kuantitas <= 0.
 */
function calculateTotalPrice(quantity, unitPrice) {
  if (typeof quantity !== "number" || typeof unitPrice !== "number") {
    throw new TypeError("quantity dan unitPrice harus berupa angka");
  }
  if (unitPrice < 0) {
    throw new RangeError("unitPrice tidak boleh negatif");
  }
  if (quantity <= 0) {
    return 0;
  }
  return quantity * unitPrice;
}

/**
 * Menghitung harga akhir setelah diskon persentase.
 * @param {number} price - Harga awal (>= 0).
 * @param {number} discountPercent - Persentase diskon (0 sampai 100).
 * @returns {number} Harga setelah diskon.
 */
function calculateDiscountedPrice(price, discountPercent) {
  if (typeof price !== "number" || typeof discountPercent !== "number") {
    throw new TypeError("price dan discountPercent harus berupa angka");
  }
  if (price < 0) {
    throw new RangeError("price tidak boleh negatif");
  }
  if (
    discountPercent < MIN_DISCOUNT_PERCENT ||
    discountPercent > MAX_DISCOUNT_PERCENT
  ) {
    throw new RangeError("discountPercent harus berada di antara 0 dan 100");
  }

  const discountAmount = (price * discountPercent) / PERCENT_DIVISOR;
  return price - discountAmount;
}

/**
 * Menghitung total akhir pesanan termasuk pajak.
 * @param {Array<{price: number, qty: number}>} items - Daftar item pesanan.
 * @param {number} taxRate - Tarif pajak dalam bentuk desimal (mis. 0.11 untuk 11%).
 * @returns {number} Total akhir pesanan setelah pajak.
 */
function calculateOrderTotal(items, taxRate) {
  if (!Array.isArray(items)) {
    throw new TypeError("items harus berupa array");
  }
  if (typeof taxRate !== "number" || taxRate < 0) {
    throw new RangeError("taxRate harus berupa angka >= 0");
  }

  const subtotal = items.reduce((accumulator, item) => {
    return accumulator + calculateTotalPrice(item.qty, item.price);
  }, 0);

  return subtotal + subtotal * taxRate;
}

module.exports = {
  getAdminPassword,
  getRegisteredUsers,
  calculateTotalPrice,
  calculateDiscountedPrice,
  calculateOrderTotal,
};
