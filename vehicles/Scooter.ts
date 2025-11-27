import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

class Scooter extends Vehicle{
    constructor(vin:string){
        super(vin, VehicleType.SCOOTER)
    }
}

export default Scooter;