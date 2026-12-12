import { Router } from "express";
import { BrandController } from "../controllers/brands.controller.ts";
import { validate } from "../middlewares/validateData.ts";
import { createBrandValidator } from "../validators/brand.ts";
import { paginationValidator } from "../validators/pagination.ts";

export class BrandRoutes {
  static get router(): Router {
    const router = Router();
    const brandController = new BrandController();

    router.get("/", paginationValidator, validate, brandController.getBrands);
    router.post("/", createBrandValidator, validate, brandController.createBrand);

    return router;
  }
}
