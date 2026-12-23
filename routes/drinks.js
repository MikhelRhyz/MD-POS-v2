    import express from "express";
    import { drinks } from "../data/store.js";

    const router = express.Router();

    router.get("/", (req, res) => {
        if (req.query.maxStock !== undefined && req.query.maxStock !== "") {
            const maxStock = Number(req.query.maxStock);
            if (Number.isNaN(maxStock)) {
                return res.status(400).json({ error: "maxStock must be a valid number" });
            }
            return res.status(200).json(drinks.filter((d) => d.stock <= maxStock));
        }
        res.status(200).json(drinks);
    });

    router.get("/:id", (req, res) => {
        const id = Number(req.params.id);
        const target = drinks.find((d) => d.id === id);

        if (!target) {
            return res.status(404).json({ error: "Drink not found" });
        }

        res.status(200).json(target);
    });

    router.post("/", (req, res) => {
        const { name, price, stock } = req.body;

        if (typeof name !== "string" || name.trim() === "") {
            return res.status(400).json({ error: "name cannot be empty and include letters only " })
        }

        if (Number.isNaN(price) || price <= 0) {
            return res.status(400).json({ error: "Price must be a valid number greater than 0" })
        }

        if (!Number.isInteger(stock) || stock < 0) {
            return res.status(400).json({ error: "stock must be a valid whole number 0 or greater" })
        }

        const nextId = drinks.length > 0 ? Math.max(...drinks.map((d) => d.id)) + 1 : 1;
        const nextItem = { id: nextId, name: name, price: price, stock: stock };

        drinks.push(nextItem);

        res.status(201).json({ message: "item added", drink: nextItem });
    })

    router.patch(`/:id`, (req, res) => {
        const id = Number(req.params.id);
        const target = drinks.find((d) => d.id === id);

        if (!target) {
            return res.status(404).json({ error: "drink not found." });
        }

        if (req.body.price !== undefined) {
            const newPrice = Number(req.body.price);

            if (Number.isNaN(newPrice) || newPrice <= 0) {
                return res.status(400).json({ error: "price must be greater than 0" });
            }

            target.price = newPrice;
        }

        if (req.body.stock !== undefined) {
            const newStock = Number(req.body.stock);
            console.log(newStock);
            if (!Number.isInteger(newStock) || newStock < 0) {
                return res.status(400).json({ error: "Stock must be a whole number of 0 or more" });
            }

            target.stock = newStock;
        }

        res.status(200).json(target);

    });

    export default router;