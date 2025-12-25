import express from "express";

const router = express.Router();

router.get("/", detAllProducts);
export default router;
