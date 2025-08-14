import OrderModel from "../models/order.model.js";
import ProductModel from "../models/product.modal.js";
import UserModel from "../models/user.model.js";

export const createorder = async (req, res) => {
  try {
    const {
      userId,
      products,
      Total,
      orderStatus,
      deliver_address,
      Paymentstatus,
      PaymentId,
    } = req.body;

    const order = new OrderModel({
      userId,
      products,
      Total,
      orderStatus,
      deliver_address,
      Paymentstatus,
      PaymentId,
    });

    // Decrease stock for each product
    for (let item of req.body.products) {
      try {
        await ProductModel.findByIdAndUpdate(
          item.productId,
          {
            $inc: { countInStock: -item.quantity },
          },
          { new: true }
        );
      } catch (err) {
        console.log("Error updating stock for:", item.productId, err.message);
      }
    }

    const savedOrder = await order.save();

    res.status(201).json({
      savedOrder,
      message: "Order created successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Error creating order", error: true });
  }
};

export const getOrderDetails = async (req, res) => {
  try {
    const userId = req.params.id;
    const order = await OrderModel.find({ userId })
      .sort({ createdAt: -1 })
      .populate("deliver_address userId")
      .populate("products.productId");
    res.status(200).json({
      data: order,
      message: "Order details",
      error: false,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error getting orders",
      error: true,
      success: false,
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, orderStatus } = req.body;
    const updatedOrder = await OrderModel.findByIdAndUpdate(orderId, {
      orderStatus,
    });
    res.status(200).json({
      data: updatedOrder,
      message: "Order status updated successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating order status",
      error: true,
      success: false,
    });
  }
};

export const getallOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find()
      .populate("deliver_address userId")
      .populate("products.productId");
    res.status(200).json({
      data: orders,
      message: "Orders fetched successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching orders",
      error: true,
      success: false,
    });
  }
};

export const getAllSales = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const sales = await OrderModel.find();

    let TotalSales = 0;

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    // Initialize all months with 0
    const MonthlySales = months.map((month) => ({
      month,
      totalSales: 0,
    }));

    // Process each order
    sales.forEach((sale) => {
      const saleDate = new Date(sale.createdAt);
      const year = saleDate.getFullYear();
      const monthIndex = saleDate.getMonth(); // 0-based

      // Only include current year
      if (year === currentYear) {
        const amount = parseFloat(sale.Total || 0);
        TotalSales += amount;
        MonthlySales[monthIndex].totalSales += amount;
      }
    });

    return res.status(200).json({
      message: "Sales fetched successfully",
      success: true,
      error: false,
      data: sales,
      TotalSales,
      MonthlySales,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching sales",
      error: error.message || error,
      success: false,
    });
  }
};
export const getTotalUsers = async (req, res) => {
  try {
    const users = await UserModel.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    // Create a baseline array with all months and TotalUsers = 0
    const MonthlyUsers = months.map((month) => ({
      month,
      TotalUsers: 0,
    }));

    // Update counts based on aggregation results
    users.forEach(({ _id, count }) => {
      const monthIndex = _id.month - 1;
      if (MonthlyUsers[monthIndex]) {
        MonthlyUsers[monthIndex].TotalUsers += count;
      }
    });

    return res.status(200).json({
      message: "Users fetched successfully",
      success: true,
      MonthlyUsers,
      TotalUsers: users.reduce((acc, u) => acc + u.count, 0),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching users",
      error: error.message || error,
      success: false,
    });
  }
};
