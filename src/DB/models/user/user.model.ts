import { MongooseModule } from "@nestjs/mongoose"
import { user, userSchema } from "./user.schema"
import { Document } from "mongoose"

export const User=MongooseModule.forFeature([{name:user.name,schema:userSchema}])

//type
export  type TUser=user&Document