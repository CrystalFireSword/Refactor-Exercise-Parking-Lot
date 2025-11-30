import Vehicle from "../../vehicles/Vehicle.js"
import BillingStrategy from "../billingStrategy.js";
import { mallCostMap } from "./mallBillingConfig.js";
import { ErrorEnums } from "../../validation/errorEnums.js";
import { VehicleType } from "../../vehicles/vehicleType.js";

class MallBillingStrategy extends BillingStrategy {
    constructor() {
        super(mallCostMap)
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        try {
            super.validateTime(time)
            const type = vehicle["type"];
            const record = super.findFeeInterval(time, type)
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


const mall: MallBillingStrategy = new MallBillingStrategy();
// console.log(mall.calculateFee(1.5, new Vehicle("iytit", VehicleType.SUV)))

export default MallBillingStrategy;