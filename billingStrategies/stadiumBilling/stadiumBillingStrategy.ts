import Vehicle from "../../vehicles/Vehicle.js";
import BillingStrategy from "../billingStrategy.js";
import { ErrorEnums } from "../../validation/errorEnums.js";
import { VehicleType } from "../../vehicles/vehicleType.js";
import { stadiumCostMap } from "./stadiumBillingConfig.js";
import type { FeeConditions } from "../feeConditions.js";
import { IntervalType } from "../intervalTypeEnum.js";
class StadiumBillingStrategy extends BillingStrategy {
    constructor() {
        super(stadiumCostMap)
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        try {
            super.validateTime(time)
            const type = vehicle["type"];
            const record = super.findFeeInterval(time, type);
            // console.log(record)
            if (record === undefined) {
                throw new Error(ErrorEnums.INTERVAL_TYPE_NOT_FOUND)
            }
            return this.calculateTimeBasedFee(record, time)
        } catch (e) {
            throw e;
        }
    }
    protected calculateTimeBasedFee(record: FeeConditions, time: number): number {
        if (record.type == IntervalType.FLAT) {
            return (record.additionalFee || 0) + record.fee;
        }
        if (record.type == IntervalType.HOURLY) {
            // subtracting the start time of the interval to get the remaining time in hours to calculate the fee
            // to ensure that the 12th hours (beginning of the interval) is also included
            // For eg, for 15 hours, 15-12 = 3+1 = 4 hours of hourly bill is calculated
            return (record.additionalFee || 0) + ((Math.ceil(time - record.interval[0]) + 1) * record.fee)
        }
        throw new Error(ErrorEnums.INTERVAL_TYPE_NOT_FOUND)
    }
}
const stadium: StadiumBillingStrategy = new StadiumBillingStrategy();
// console.log(stadium.calculateFee(12, new Vehicle("iytit", VehicleType.MOTORCYCLE)))

export default StadiumBillingStrategy;