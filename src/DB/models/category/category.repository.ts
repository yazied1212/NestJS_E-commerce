import { Injectable } from "@nestjs/common";
import { DBservices } from "../../db.service";
import { TCategory } from "./category.model";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { category } from "./category.schema";

@Injectable()
export class CategoryRepository extends DBservices<TCategory> {
  constructor(@InjectModel(category.name) private categoryModel: Model<TCategory>) {
    super(categoryModel);
  }

}