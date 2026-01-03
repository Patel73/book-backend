// import express from 'express';
// import { getBook } from '../controller/book_controller';
// const router = express.Router();

// router.get('/', getBook);

// export default router;

import express from "express";
import { getBook } from "../controller/book_controller.js";

const router = express.Router();

router.get("/", getBook);

export default router;
