import { VehicleCategory } from "./vehicleCategory.js";
import { VehicleType } from "./vehicleType.js";

export const typeToCategoryMap: Record<VehicleType, VehicleCategory> = {
  [VehicleType.MOTORCYCLE]: VehicleCategory.TWO_WHEELER,
  [VehicleType.SCOOTER]: VehicleCategory.TWO_WHEELER,
  [VehicleType.CAR]: VehicleCategory.FOUR_WHEELER,
  [VehicleType.SUV]: VehicleCategory.FOUR_WHEELER,
  [VehicleType.BUS]: VehicleCategory.HEAVY_VEHICLE,
  [VehicleType.TRUCK]: VehicleCategory.HEAVY_VEHICLE
};
