import express from "express";
import { drinks, orders, getNextOrderId } from "../data/store.js";

const router = express.Router();

router.get("/", (req, res) => {
    if (req.query.drinkId !== undefined && req.query.drinkId !== "") {
        const drinkId = Number(req.query.drinkId);
        return res.status(200).json(orders.filter((o) => o.drinkId === drinkId));
    }

    res.status(200).json(orders);
});

router.post("/", (req, res) => {
    const id = Number(req.body.id);
    const qty = Number(req.body.qty);
    const target = drinks.find((d) => d.id === id);

    if (!target) {
        return res.status(404).json({ error: "drink id not found." });
    }

    if (!Number.isInteger(qty) || qty <= 0) {
        return res.status(400).json({ error: "quantity must be greater than 0" });
    }

    if (qty > target.stock) {
        return res.status(400).json({ error: "not enough stock" });
    }

    target.stock -= qty;

    const order = {
        orderId: getNextOrderId(),
        drinkId: target.id,
        drinkName: target.name,
        qty,
        unitPrice: target.price,
        total: target.price * qty,
    };

    orders.push(order);

    res.status(201).json({
        order,
        remainingStocks: target.stock,
    });
})

export default router;