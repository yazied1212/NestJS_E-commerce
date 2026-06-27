import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({versionKey:false,timestamps:true})
export class otp{
    @Prop({
      type: String,
      required: true,
      unique: [true, "email already exists"],
      lowercase: true,
    })
     email!:string;
     @Prop({ type: String, required: true })
    otp!: string;
    @Prop({ type: Date, default: Date.now })
    destroyedAt!:Date 
}

export const otpSchema=SchemaFactory.createForClass(otp)

otpSchema.index({ destroyedAt: 1 }, { expireAfterSeconds: 120 });