import Vehicle from "../../vehicles/Vehicle.js"
import BillingStrategy from "../billingStrategy.js";
import { mallCostMap } from "./mallBillingConfig.js";
import { ErrorEnums } from "../../validation/errorEnums.js";

class MallBillingStrategy extends BillingStrategy {
    constructor() {
        super(mallCostMap)
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        try {
            super.validateTime(time)
            const type = vehicle["type"];
            const record = super.findRecordForInterval(time, type)
            if (record === undefined) {
                throw new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND)
            }
            return super.calculateTimeBasedFee(record, time)
        }
        catch (e) {
            throw e
        }
    }
}

export default MallBillingStrategy;