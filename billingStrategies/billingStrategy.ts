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
    protected findFeeInterval(time: number, type: VehicleType) {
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

