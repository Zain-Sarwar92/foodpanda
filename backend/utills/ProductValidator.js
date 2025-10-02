// validators/productValidator.js

import { body } from "express-validator";

const ProductValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters long"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters"),

  body("category").trim().notEmpty().withMessage("Category is required"),
  body("brand").trim().notEmpty().withMessage("Brand is required"),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number"),
  body("rating")
    .notEmpty()
    .withMessage("Rating is required")
    .isFloat({ min: 0 })
    .isFloat({ max: 5 })
    .withMessage("Price must be a non-negative number between 0 and 5"),

  body("discount")
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage("Discount must be between 0 and 100"),

  body("countInStock")
    .notEmpty()
    .withMessage("countInStock is required")
    .isInt({ min: 0 })
    .withMessage("countInStock must be a non-negative integer"),

  body("images")
    .optional()
    .isArray()
    .withMessage("Images must be an array of strings"),

  body("isFeatured")
    .optional()
    .isBoolean()
    .withMessage("isFeatured must be a boolean"),
];

export default ProductValidator;
