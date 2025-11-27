import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

class Bus extends Vehicle{
    constructor(vin:string){
        super(vin, VehicleType.BUS)
    }
}

export default Bus;