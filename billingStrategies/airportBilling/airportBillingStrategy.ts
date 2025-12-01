import Vehicle from "../../vehicles/Vehicle.js";
import BillingStrategy from "../billingStrategy.js";
import { ErrorEnums } from "../../validation/errorEnums.js";
import { airportCostMap } from "./airportBillingConfig.js";

class AirportBillingStrategy extends BillingStrategy {
    constructor() {
        super(airportCostMap)
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        try {
            super.validateTime(time)
            const type = vehicle["type"];
            const record = super.findRecordForInterval(time, type)
            if (record === undefined) {
                throw new Error(ErrorEnums.INTERVAL_TYPE_NOT_FOUND)
            }
            return super.calculateTimeBasedFee(record, time)
        }
        catch (e) {
            throw e;
        }
    }
}

export default AirportBillingStrategy;