import { DataTypes, Model } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

export interface IBrand extends Model {
  id: number;
  name: string;
  description: string;
}

const Brand = sequelize.define<IBrand>(
  "Brand",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 255],
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeValidate: brand => {
        if (typeof brand.name === "string") {
          brand.name = brand.name.trim();
        }
        if (typeof brand.description === "string") {
          brand.description = brand.description.trim();
        }
      },
    },
  },
);

export default Brand;
