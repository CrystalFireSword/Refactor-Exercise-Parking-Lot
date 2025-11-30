import Vehicle from "../vehicles/Vehicle.js";
import type BillingStrategy from "./billingStrategy.js";
import { ErrorEnums } from "../validation/errorEnums.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { typeToCategoryMap } from "../vehicles/typeToCategoryMap.js";
import { VehicleType } from "../vehicles/vehicleType.js";

class StadiumBillingStrategy implements BillingStrategy {
    private costMap: Partial<Record<VehicleCategory, number>>;
    private costMapInterval1: Partial<Record<VehicleCategory, number>>;
    private costMapInterval2: Partial<Record<VehicleCategory, number>>;
    private interval1: [number, number];
    private interval2: [number, number];
    constructor() {
        this.costMap = {
            [VehicleCategory.TWO_WHEELER]: 100,
            [VehicleCategory.FOUR_WHEELER]: 200
        } // for hourly charges
        this.costMapInterval1 = {
            [VehicleCategory.TWO_WHEELER]: 30,
            [VehicleCategory.FOUR_WHEELER]: 60
        }
        this.costMapInterval2 = {
            [VehicleCategory.TWO_WHEELER]: 90,
            [VehicleCategory.FOUR_WHEELER]: 180
        }
        // ends not included in intervals
        this.interval1 = [0, 4]
        this.interval2 = [4, 12]
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        const type = vehicle["type"];
        if (time < this.interval1[1]) {
            return this.calculateIntervalCharge(type, this.costMapInterval1)
        }
        else if (time < this.interval2[1]) {
            return this.calculateIntervalCharge(type, this.costMapInterval2)
        }
        else {
            const baseCharge = this.calculateIntervalCharge(type, this.costMapInterval2)
            const hourlyCharge = this.calculateHourlyCharge(time - this.interval2[1], type, this.costMap)
            return baseCharge + hourlyCharge;
        }
    }
    private calculateIntervalCharge(type: VehicleType, intervalMap: Partial<Record<VehicleCategory, number>>) {
        const value = intervalMap[typeToCategoryMap[type]]
        if (value == undefined) {
            throw ErrorEnums.VEHICLE_TYPE_NOT_FOUND
        }
        return value;
    }
    private calculateHourlyCharge(time: number, type: VehicleType, intervalMap: Partial<Record<VehicleCategory, number>>) {
        const value = intervalMap[typeToCategoryMap[type]]
        if (value == undefined) {
            throw ErrorEnums.VEHICLE_TYPE_NOT_FOUND
        }
        return Math.ceil(time) * value;
    }
}
const stadium: StadiumBillingStrategy = new StadiumBillingStrategy();
console.log(stadium.calculateFee(1.5, new Vehicle("iytit", VehicleType.MOTORCYCLE)));

export default StadiumBillingStrategy;