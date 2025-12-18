import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateCarDto } from './dto/cars.dto';
import { UserDto } from './dto/user.dto';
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

  @Post('/signin')
  @UsePipes(new ValidationPipe())
  createUSer(@Body() userDto: UserDto) {
    const { email, password } = userDto;

    return {
      success: true,
      message: 'registration successfully done',
      email,
      password,
    };
  }
}
