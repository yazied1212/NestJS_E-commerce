import { Injectable } from "@nestjs/common";
import { Model, ProjectionType, QueryFilter, QueryOptions, Types, UpdateQuery } from "mongoose";

@Injectable()
export class DBservices<T>{
    constructor(private readonly model:Model<T>){}

    create(document:Partial<T>): Promise<T>{
        return this.model.create(document)
    }

    findById(_id:Types.ObjectId):Promise<T|null>{
        return this.model.findById(_id)
    }

    findByIdAndUpdate(_id:Types.ObjectId,update:UpdateQuery<T>):Promise<T|null>{
        return this.model.findByIdAndUpdate(_id,update,{ new: true })
    }

    findOne(filter:QueryFilter<T>,projection?:ProjectionType<T>,options?:QueryOptions):Promise<T|null>{
        return this.model.findOne(filter,projection,options)
    }
    findOneAndUpdate(filter:QueryFilter<T>,update:UpdateQuery<T>):Promise<T|null>{
        return this.model.findOneAndUpdate(filter,update)
    }
    find(filter?:QueryFilter<T>,projection?:ProjectionType<T>,options?:QueryOptions):Promise<T[]|null>{
        return this.model.find(filter,projection,options)
    }
}