import { Router } from "express";
import auth from "../middleware/auth.js";
import {
  createorder,
  getallOrders,
  getAllSales,
  getOrderDetails,
  getTotalUsers,
  updateOrderStatus,
} from "../controllers/order.controller.js";

const OrderRouter = Router();

OrderRouter.post("/create", auth, createorder);
OrderRouter.get("/get/:id", auth, getOrderDetails);
OrderRouter.put("/update/:id", auth, updateOrderStatus);
OrderRouter.get("/get", auth, getallOrders);
OrderRouter.get("/getusers", auth, getTotalUsers);
OrderRouter.get("/getsales", auth, getAllSales);

// OrderRouter.get("/createcheckoutsession", auth, createCheckoutSession);

export default OrderRouter;
