import Vehicle from "../../vehicles/Vehicle.js";
import BillingStrategy from "../billingStrategy.js";
import { ErrorEnums } from "../../validation/errorEnums.js";
import { VehicleType } from "../../vehicles/vehicleType.js";
import { airportCostMap } from "./airportBillingConfig.js";

class AirportBillingStrategy extends BillingStrategy {
    constructor() {
        super(airportCostMap)
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        try {
            super.validateTime(time)
            const type = vehicle["type"];
            const record = super.findFeeInterval(time, type)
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
const airport: AirportBillingStrategy = new AirportBillingStrategy();
// console.log(airport.calculateFee(0.5, new Vehicle("iytit", VehicleType.MOTORCYCLE)))

export default AirportBillingStrategy;