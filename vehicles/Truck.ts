import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

class Truck extends Vehicle{
    constructor(vin:string){
        super(vin, VehicleType.TRUCK)
    }
}

export default Truck;