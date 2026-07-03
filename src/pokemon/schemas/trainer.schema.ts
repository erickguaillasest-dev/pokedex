import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TrainerDocument = Trainer & Document;

@Schema({ timestamps: true })
export class Trainer {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, min: 0 })
  age: number;

  @Prop({ required: true })
  region: string;

  @Prop({ default: 0 })
  badges: number;

 
  @Prop({ type: [{ type: Types.ObjectId, ref: 'Pokemon' }] })
  pokemons: Types.ObjectId[];
}

export const TrainerSchema = SchemaFactory.createForClass(Trainer);