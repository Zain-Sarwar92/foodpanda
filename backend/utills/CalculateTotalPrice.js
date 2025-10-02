import Product from "../models/ProductModel.js";

export const calculateTotalPrice = async (products) => {
  let totalPrice = 0;

  for (const item of products) {
    const product = await Product.findById(item.product);

    if (!product) {
      throw new Error(`Product not found: ${item.product}`);
    }

    const quantity = parseInt(item.quantity);
    const discount = product.discount || 0;
    const discountedPrice = discount * quantity;

    totalPrice += product.price * quantity - discountedPrice;
  }

  return totalPrice;
};
