import { Router } from "express";
import { v4 } from "uuid";
import User from "./app/models/User.js";
import UserController from "./controllers/UserController.js";
import SessionController from "./controllers/SessionController.js";
import ProductController from "./controllers/ProductController.js";
import multer from "multer";
import multerConfig from './config/multer.cjs'


const routes = new Router()
const upload = multer(multerConfig)

console.log(ProductController);
console.log(ProductController.index);

routes.post('/users', UserController.store)
routes.post('/session', SessionController.store);
routes.post('/products', upload.single('file'), ProductController.store);
routes.get('/products', ProductController.index);

export default routes