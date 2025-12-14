import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { CreateCarDto } from './dto/cars.dto';
@Controller('cars')
export class CarsController {
  @Get()
  getAllCars(): string {
    return 'all cars returned';
  }

  @Get('/:id')
  getSingleCar(@Param() params: any) {
    return {
      name: 'mercedes',
      id: params.id,
    };
  }

  @Post()
  createCar(@Body() createCarDto: CreateCarDto) {
    const { brand, count } = createCarDto;

    if (!brand) {
      throw new BadRequestException('please enter car brand');
    }

    return {
      success: true,
      message: `${brand} car was inserted ${count || 1} times`,
    };
  }
}
