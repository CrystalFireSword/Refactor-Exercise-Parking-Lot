import TwoWheeler from "./TwoWheeler.js";
import { VehicleType } from "./vehicleType.js";

export const VehicleCategory = {
    TWO_WHEELER: 'Two Wheeler',
    FOUR_WHEELER: 'Four Wheeler',
    HEAVY_VEHICLE: 'Heavy Vehicle'
} as const;

export type VehicleCategory = typeof VehicleCategory[keyof typeof VehicleCategory];