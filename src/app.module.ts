import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarsModule } from './cars/cars.module';
import { CarsController } from './cars/cars.controller';

@Module({
  imports: [CarsModule],
  controllers: [AppController, CarsController],
  providers: [AppService],
})
export class AppModule {}
