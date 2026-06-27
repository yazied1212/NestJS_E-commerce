import { MongooseModule } from "@nestjs/mongoose";
import { category, categorySchema } from "./category.schema";
import { Document } from "mongoose";

export const Category=MongooseModule.forFeature([{name:"category",schema:categorySchema}])
export type TCategory=category & Document