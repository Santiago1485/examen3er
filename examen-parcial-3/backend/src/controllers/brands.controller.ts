import type { Request, Response } from "express";
import { ValidationError } from "sequelize";
import { Brand } from "../models/index.ts";

export class BrandController {
  public async getBrands(req: Request, res: Response) {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const offset = (page - 1) * limit;

      const { count: total, rows } = await Brand.findAndCountAll({
        attributes: ["id", "name", "description"],
        limit,
        offset,
        order: [["id", "ASC"]],
      });

      res.status(200).json({
        brands: rows.map(({ id, name, description }) => ({ id, name, description })),
        page,
        limit,
        total,
        totalPages: total === 0 ? 0 : Math.ceil(total / limit),
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createBrand(req: Request, res: Response) {
    try {
      const brand = await Brand.create({
        name: req.body.name,
        description: req.body.description,
      });

      res.status(201).json({
        id: brand.id,
        name: brand.name,
        description: brand.description,
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ message: "invalid brand data" });
      }

      console.error(error);
      res.status(500).json({ message: "internal server error" });
    }
  }
}
