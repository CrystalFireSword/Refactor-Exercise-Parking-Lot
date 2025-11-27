import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

class Car extends Vehicle{
    constructor(vin:string){
        super(vin, VehicleType.CAR)
    }
}

export default Car;