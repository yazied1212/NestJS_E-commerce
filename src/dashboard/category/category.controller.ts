import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { RolesGuard } from "../../common/guards/role.guard";
import { roles } from "../../common";
import { AuthGuard } from "../../common/guards/auth.guard";
import { CategoryServices } from "./category.service";
import { CreateCategoryDto } from "./dto";
import type { TUser } from "../../DB/models/user/user.model";
import { AuthUser } from "../../common/decorators/authUser";


@Controller("dashboard/category")
@UseGuards(AuthGuard,RolesGuard([roles.admin]))
export class CategoryController {
    constructor(private readonly categoryService:CategoryServices){}
    @Post() 
    create(@Body() createCategoryDto:CreateCategoryDto,@AuthUser()user:TUser){
        return this.categoryService.create(createCategoryDto,user)
    }


}