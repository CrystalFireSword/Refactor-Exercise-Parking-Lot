import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

class Motorcycle extends Vehicle{
    constructor(vin:string){
        super(vin, VehicleType.MOTORCYCLE)
    }
}

export default Motorcycle;