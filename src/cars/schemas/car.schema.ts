import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CarDocument = HydratedDocument<Car>;

export enum FuelType {
  PETROL = 'petrol',
  DIESEL = 'diesel',
  ELECTRIC = 'electric',
  HYBRID = 'hybrid',
}

export enum Transmission {
  MANUAL = 'manual',
  AUTOMATIC = 'automatic',
}

export enum CarStatus {
  AVAILABLE = 'available',
  RESERVED = 'reserved',
  SOLD = 'sold',
}

@Schema({ timestamps: true, versionKey: false })
export class Car {
  @Prop({ required: true, trim: true, minlength: 2, maxlength: 40 })
  brand: string;

  @Prop({ required: true, trim: true, minlength: 1, maxlength: 50 })
  model: string;

  @Prop({ required: true, min: 1886, max: new Date().getFullYear() + 1 })
  year: number;

  @Prop({ required: true, trim: true })
  color: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, min: 0, default: 0 })
  mileage: number;

  @Prop({ required: true, enum: Object.values(FuelType) })
  fuelType: FuelType;

  @Prop({ required: true, enum: Object.values(Transmission) })
  transmission: Transmission;

  @Prop({
    required: true,
    unique: true,
    trim: true,
    uppercase: true,
    index: true,
  })
  registrationNumber: string;

  @Prop({ trim: true, maxlength: 500, default: '' })
  description: string;

  @Prop({
    required: true,
    enum: Object.values(CarStatus),
    default: CarStatus.AVAILABLE,
  })
  status: CarStatus;
}

export const CarSchema = SchemaFactory.createForClass(Car);
