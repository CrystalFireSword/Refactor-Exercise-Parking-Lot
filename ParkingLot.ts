import { VehicleType } from "./vehicles/vehicleType.js";
import type BillingStrategy from "./billingStrategies/billingStrategy.js";
import type LayoutStrategy from "./layoutStrategies/layoutStrategy.js";
import Bill from "./bill/bill.js";
import MallBillingStrategy from "./billingStrategies/mallBillingStrategy.js";
import MallLayoutStrategy from "./layoutStrategies/mallLayoutStrategy.js";

class ParkingLotSystem{
    private layoutStrategy:LayoutStrategy;
    private billingStrategy:BillingStrategy;
    constructor(layoutStrategy: LayoutStrategy, billingStrategy:BillingStrategy){
        this.billingStrategy= billingStrategy;
        this.layoutStrategy = layoutStrategy;
    }
    public setLayoutStrategy(layoutStrategy:any){
        this.layoutStrategy = layoutStrategy;
    }
    public setBillingStrategy(billingStrategy:any){
        this.billingStrategy = billingStrategy;
    }
    public parkVehicle(vin:any, type:string){
        this.layoutStrategy.parkVehicle(vin, type);
        return vin
    }
    public unparkVehicle(vin:any, type:VehicleType){
        const {vehicle, unparkTime} =  this.layoutStrategy.unparkVehicle(vin, type);
        const bill:Bill = new Bill(vehicle, unparkTime, this.billingStrategy);
        return bill.generateBill()
    }
}

const mallPark = new ParkingLotSystem(new MallLayoutStrategy(), new MallBillingStrategy())
mallPark.parkVehicle("Vehicle 1", "Motorcycle")

const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

async function demo() {
  await sleep(9000);  
  console.log(mallPark.unparkVehicle("Vehicle 1", VehicleType.MOTORCYCLE));
}

demo();
// TO DO;
/*
1. Write proper unit tests, error throwing etc. logic for invalid cases
2. Write error enums
3. Validation flow wherever applicable.
*/

/*
Current flow : Start here, set strategy, calculate internally
*/