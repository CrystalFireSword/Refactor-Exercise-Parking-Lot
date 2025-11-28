import Vehicle from "../vehicles/Vehicle.js";
import type BillingStrategy from "./billingStrategy.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import Motorcycle from "../vehicles/Motorcycle.js";

class MallBillingStrategy implements BillingStrategy{
    private costMap: Record<VehicleType, number>;
    constructor(){
        this.costMap = {
            [VehicleType.MOTORCYCLE]:10,
            [VehicleType.SCOOTER]:10,
            [VehicleType.CAR]:20,
            [VehicleType.SUV]:20,
            [VehicleType.BUS]:50,
            [VehicleType.TRUCK]:50
        }
    }
    calculateFee(time: number, vehicle: Vehicle): number {
        const type = vehicle["type"];
        if (type in this.costMap){            
            const value = this.costMap[type]
            return Math.ceil(time)*value;
        }
        return 0;        
    }
}
const mall:MallBillingStrategy = new MallBillingStrategy();
console.log(mall.calculateFee(1.5, new Motorcycle("iytit")));

export default MallBillingStrategy;