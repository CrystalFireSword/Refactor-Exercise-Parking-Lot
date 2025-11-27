import Vehicle from "../vehicles/Vehicle.js";

export default interface BillingStrategy{
    calculateFee(time:number, vehicle:Vehicle):number
}

