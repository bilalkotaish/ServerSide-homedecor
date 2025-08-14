import { Router } from "express";
import auth from "../middleware/auth.js";
import upload from "../middleware/multer.js";
import {
  createProduct,
  createProductColor,
  createProductSize,
  createProductWeight,
  deletebannerimage,
  deleteMultipleProduct,
  deleteProduct,
  deleteProductimage,
  deleteProductColor,
  deleteProductsize,
  deleteProductweight,
  filterProducts,
  getAllProducts,
  getFeaturedProduct,
  getProduct,
  getProductByCategory,
  getProductByCatName,
  getProductByRating,
  getProductBySubCategory,
  getProductBySubCatName,
  getProductByThirdSubCategory,
  getProductByThirdSubCatName,
  getProductCount,
  getProductColor,
  getProductColorById,
  getProductsByPrice,
  getProductSize,
  getProductSizeById,
  getProductWeight,
  getProductweightById,
  SearchProducts,
  SortProducts,
  UpdateProduct,
  UpdateProductColor,
  UpdateProductSize,
  UpdateProductWeight,
  uploadBannerImage,
  uploadProductImage,
} from "../controllers/product.controller.js";

const ProductRouter = Router();

ProductRouter.post(
  "/uploadimage",
  auth,
  upload.array("images"),
  uploadProductImage
);
ProductRouter.post(
  "/uploadbannerimage",
  auth,
  upload.array("images"),
  uploadBannerImage
);
ProductRouter.post("/create", auth, createProduct);
ProductRouter.post("/AddColor", auth, createProductColor);
ProductRouter.post("/addSize", auth, createProductSize);
ProductRouter.post("/AddWeight", auth, createProductWeight);
ProductRouter.post("/filters", filterProducts);
ProductRouter.post("/Sort", SortProducts);
ProductRouter.post("/search", auth, SearchProducts);

ProductRouter.get("/products", getAllProducts);
ProductRouter.get("/getColors", getProductColor);
ProductRouter.get("/getSizes", getProductSize);
ProductRouter.get("/getWeights", getProductWeight);
ProductRouter.get("/getColors/:id", getProductColorById);
ProductRouter.get("/getSizes/:id", getProductSizeById);
ProductRouter.get("/getWeights/:id", getProductweightById);
ProductRouter.delete("/deleteimage", auth, deleteProductimage);
ProductRouter.delete("/deletebannerimage", auth, deletebannerimage);

ProductRouter.delete("/deleteSize/:id", deleteProductsize);
ProductRouter.delete("/deleteWeight/:id", deleteProductweight);
ProductRouter.delete("/deleteColor/:id", deleteProductColor);

ProductRouter.get("/products/:id", getProductByCategory);
ProductRouter.get("/productsbyCatname", getProductByCatName);
ProductRouter.get("/productSub/:id", getProductBySubCategory);
ProductRouter.get("/productsbySubCatname", getProductBySubCatName);
ProductRouter.get("/productthirdSub/:id", getProductByThirdSubCategory);
ProductRouter.get("/productsbythirdSubCatname", getProductByThirdSubCatName);
ProductRouter.get("/productsByPrice", getProductsByPrice);
ProductRouter.get("/productsByRating", getProductByRating);
ProductRouter.get("/productsCount", getProductCount);
ProductRouter.get("/isFeatured", getFeaturedProduct);
ProductRouter.delete("/:id", deleteProduct);
ProductRouter.get("/:id", getProduct);
ProductRouter.delete("/deleteMultiple", deleteMultipleProduct);
ProductRouter.put("/updateProduct/:id", auth, UpdateProduct);
ProductRouter.put("/updateColors/:id", auth, UpdateProductColor);
ProductRouter.put("/updatesize/:id", auth, UpdateProductSize);
ProductRouter.put("/updateWeight/:id", auth, UpdateProductWeight);

export default ProductRouter;
