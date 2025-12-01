import Bill from "../bill/bill.js";
import MallBillingStrategy from "../billingStrategies/mallBilling/mallBillingStrategy.js";
import ParkingTicket from "../parkingTicket/parkingTicket.js";
import Vehicle from "../vehicles/Vehicle.js";
import { VehicleType } from "../vehicles/vehicleType.js";

describe("billTester", ()=>{
    it('should generate a bill for the given vehicle, exit time and billing strategy', () =>{
        const vehicle = new Vehicle("V1", VehicleType.CAR);
        const entryTime = new Date("2001-01-01T10:00:00.000Z");
        const ticket = new ParkingTicket(entryTime,1,vehicle);
        vehicle.setParkingTicket(ticket);
        const billingStrategy = new MallBillingStrategy();
        const exitTime = new Date("2001-01-01T10:00:05.000Z");
        const bill = new Bill(vehicle, exitTime, billingStrategy);
        expect(bill.generateBill()).toMatchSnapshot();
    })
})