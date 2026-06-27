import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { otp } from "./otp.schema";
import { IOTP } from "./otp.model";
import { DBservices } from "../../db.service";
import { Model } from "mongoose";

@Injectable()
export class OtpRepository extends DBservices<IOTP> {
  constructor(@InjectModel(otp.name) private otpModel: Model<IOTP>) {
    super(otpModel);
  }

}