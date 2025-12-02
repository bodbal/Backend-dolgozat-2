import { GetAllProducts } from "./product";
import { GetProductsByID } from "./product";
import { CreateProduct } from "./product";
import { UpdateProduct } from "./product";
import { DeleteProduct } from "./product";
import { Router } from "express";

const router = Router();

router.get("/", (res, req) =>{

});
router.get("/:id", (res, req) => {
  const product = GetProductsByID(req.body.params);
  if (!product) {
    console.log("404");
  }
  res.GetProductsByID(product);
});
router.post("/", (req, res) => {
  const product = GetProductsByID(req.body.params);
  if (!product) {
    console.log("404");
  }
  res.CreateProduct(product);
});
router.put("/:id", (res, req) => {
  const product = GetProductsByID(req.body.params);
  if (!product) {
    console.log("404");
  }
  res.UpdateProduct(product);
});
router.delete("/:id", (res, req) => {
  const product = GetProductsByID(req.body.params);
  if (!product) {
    console.log("404");
  }
  res.DeleteProduct(product);
});
export default router;