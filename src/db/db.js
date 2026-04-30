export const DB = {
  get: (key, def = []) => {
    try {
      return JSON.parse(localStorage.getItem('petalia_' + key)) || def;
    } catch (e) {
      return def;
    }
  },
  set: (key, val) => {
    localStorage.setItem('petalia_' + key, JSON.stringify(val));
  },
};

export const getProducts = () => DB.get('products');
export const getCategories = () => DB.get('categories');
export const getSuppliers = () => DB.get('suppliers');
export const getSales = () => DB.get('sales');
export const getDiscounts = () => DB.get('discounts');