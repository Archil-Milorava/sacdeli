import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateCarDto {
  @IsString()
  brand: string;

  @IsOptional()
  @IsNumber()
  count?: number;
}
