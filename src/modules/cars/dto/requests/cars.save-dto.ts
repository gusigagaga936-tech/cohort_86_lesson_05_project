import { Validate, Length, Matches, NotContains } from 'class-validator';

export class CarsSaveDto {
    // brand, model, year, vin, color
    brand: string;
    model: string;
    year: number;
    vin: string;
    color: string;

};