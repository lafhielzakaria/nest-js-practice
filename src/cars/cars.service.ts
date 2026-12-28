import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Car, CarDocument } from './schemas/car.schema';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarsService {
  constructor(
    @InjectModel(Car.name) private readonly carModel: Model<CarDocument>,
  ) {}

  async create(createCarDto: CreateCarDto) {
    try {
      const car = new this.carModel(createCarDto);
      return await car.save();
    } catch (error) {
      if (error?.code === 11000) {
        throw new ConflictException('Registration number already exists');
      }
      throw error;
    }
  }

  findAll() {
    return this.carModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string) {
    this.validateId(id);
    const car = await this.carModel.findById(id).exec();
    if (!car) {
      throw new NotFoundException(`Car with ID ${id} was not found`);
    }
    return car;
  }

  async update(id: string, updateCarDto: UpdateCarDto) {
    this.validateId(id);
    try {
      const car = await this.carModel
        .findByIdAndUpdate(id, updateCarDto, {
          new: true,
          runValidators: true,
        })
        .exec();

      if (!car) {
        throw new NotFoundException(`Car with ID ${id} was not found`);
      }
      return car;
    } catch (error) {
      if (error?.code === 11000) {
        throw new ConflictException('Registration number already exists');
      }
      throw error;
    }
  }

  async remove(id: string) {
    this.validateId(id);
    const car = await this.carModel.findByIdAndDelete(id).exec();
    if (!car) {
      throw new NotFoundException(`Car with ID ${id} was not found`);
    }
    return { message: 'Car deleted successfully', id: car._id };
  }

  private validateId(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid car ID');
    }
  }
}
