import { Rental } from './Rental';
export class Laptop{
    laptopId!: number;
    brand!: string;
    model!: string;
    specs!: string;
    image!: string;
    lap_condition!: string;
    availability!: boolean;
    rentals!: Rental[];

}
