import Vehicle from "../vehicles/Vehicle.js";
import { IntervalType } from "./intervalTypeEnum.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import type { VehicleType } from "../vehicles/vehicleType.js";
import type { FeeConditions } from "./feeConditions.js";
import { typeToCategoryMap } from "../vehicles/typeToCategoryMap.js";
import { ErrorEnums } from "../validation/errorEnums.js";
export default abstract class BillingStrategy {
    private costMap: Partial<Record<VehicleCategory | VehicleType, FeeConditions[]>>;
    constructor(costMap: Partial<Record<VehicleCategory | VehicleType, FeeConditions[]>>) {
        this.costMap = costMap;
    }
    abstract calculateFee(time: number, vehicle: Vehicle): number
    protected findRecordForInterval(time: number, type: VehicleType) {
        /*
        The attribute costMap contains various records with vehicle category keys,
        and fee conditions - interval, fee, type of interval (hourly, daily, flat price, etc).
        This function returns the FeeCondition corresponding to the given time and vehicle, 
        which is used for further calculation.
        */
        // time in hours
        const records = this.costMap[typeToCategoryMap[type]]
        if (records === undefined) {
            throw new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND)
        }
        return records.find(feeCondition => {
            const [start, end] = feeCondition.interval
            return time >= start && (end === null || time < end)
        })
    }

    protected calculateTimeBasedFee(record: FeeConditions, time: number): number {
        /*
        Calculates billing fee based on the type of time interval for
        fee calculation - flat, hourly, daily, etc.
        */
        if (record.type == IntervalType.FLAT) {
            return record.fee;
        }
        if (record.type == IntervalType.HOURLY) {
            return Math.ceil(time) * record.fee
        }
        if (record.type == IntervalType.DAILY) {
            return Math.ceil(time / 24) * record.fee
        }
        throw new Error(ErrorEnums.INTERVAL_TYPE_NOT_FOUND)
    }
    protected validateTime(time: number) {
        if (time < 0) {
            throw new Error(ErrorEnums.INVALID_TIME_ERROR)
        }
    }
}

