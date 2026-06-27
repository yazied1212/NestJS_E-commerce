import { Module } from "@nestjs/common";
import { CategoryController } from "./category.controller";
import { CategoryServices } from "./category.service";

@Module({
    controllers:[CategoryController],
    providers:[CategoryServices]
})

export class CategoryModule{}