import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

class SUV extends Vehicle{
    constructor(vin:string){
        super(vin, VehicleType.SUV)
    }
}

export default SUV;