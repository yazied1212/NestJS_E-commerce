import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {  SchemaTypes, Types } from "mongoose";
import slugify from "slugify"

@Schema({timestamps:true,versionKey:false})
export class category{
    @Prop({type:String,required:true,unique:true})
    name!:string
    @Prop({type:String,unique:true,default:function(this: category){
        return slugify(this.name)
    }})
    slug!:string
    @Prop({
          secure_url: { type: String, default: "" },
          public_id: { type: String, default: "" }
        })
    image!:{ secure_url: string; public_id: string }

    @Prop({type:SchemaTypes.ObjectId,required:true,ref:"User"})
    creator!:Types.ObjectId
}

export const categorySchema=SchemaFactory.createForClass(category)