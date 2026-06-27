import { Injectable } from "@nestjs/common";
import { DBservices } from "../../db.service";
import { TUser } from "./user.model";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { user } from "./user.schema";

@Injectable()
export class UserRepository extends DBservices<TUser> {
  constructor(@InjectModel(user.name) private userModel: Model<TUser>) {
    super(userModel); // pass model up to DBservices
  }}