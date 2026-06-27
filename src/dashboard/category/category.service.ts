import { CategoryRepository } from "../../DB/models/category/category.repository";
import { TUser } from "../../DB/models/user/user.model";
import { CreateCategoryDto } from "./dto";

export class CategoryServices{
    constructor(private readonly categoryService:CategoryRepository){}
    create(createCategoryDto:CreateCategoryDto,user:TUser){
        
    }
}