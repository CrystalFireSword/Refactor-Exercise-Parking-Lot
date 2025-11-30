import ParkingLotSystem from "../ParkingLot.js";
import MallParkingLayout from "../parkingLayouts/mallLayout.js";
import MallBillingStrategy from "../billingStrategies/mallBilling/mallBillingStrategy.js";
import StadiumBillingStrategy from "../billingStrategies/stadiumBilling/stadiumBillingStrategy.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import AirportBillingStrategy from "../billingStrategies/airportBilling/airportBillingStrategy.js";
import AirportLayout from "../parkingLayouts/airportLayout.js";
import { ErrorEnums } from "../validation/errorEnums.js";

function normalizeParkingOutput(output:string) {
  return output.replace(
    /Entry Time : .+GMT[+-]\d{4} \(India Standard Time\)/g,
    'Entry Time : <TIMESTAMP>'
  );
}
describe('testParkingLotSystem', () => {
    it('should set the layout and billing strategy of the parking lot system', () => {
        const layout = new MallParkingLayout();
        const billing = new MallBillingStrategy();
        const parkingLot = new ParkingLotSystem(layout, billing);
        expect(parkingLot["parkingLayout"]).toBeInstanceOf(MallParkingLayout);
        expect(parkingLot["billingStrategy"]).toBeInstanceOf(MallBillingStrategy);
    })
    it('should set the billing strategy of the parking lot system', () => {
        const layout = new MallParkingLayout();
        const billing = new MallBillingStrategy();
        const parkingLot = new ParkingLotSystem(layout, billing);
        expect(parkingLot["billingStrategy"]).toBeInstanceOf(MallBillingStrategy);
        parkingLot.setBillingStrategy(new StadiumBillingStrategy);
        expect(parkingLot["billingStrategy"]).toBeInstanceOf(StadiumBillingStrategy);
    })
    it('should park a car and return parking ticket', () => {
        const layout = new MallParkingLayout();
        const billing = new MallBillingStrategy();
        const parkingLot = new ParkingLotSystem(layout, billing);

        const ticket = parkingLot.parkVehicle("V1", VehicleType.CAR);
        expect(normalizeParkingOutput(ticket)).toMatchSnapshot();

    })
    it('should unpark a car and return bill', () => {
        const layout = new MallParkingLayout();
        const billing = new MallBillingStrategy();
        const parkingLot = new ParkingLotSystem(layout, billing);
        parkingLot.parkVehicle("V1", VehicleType.CAR);
        const billString = parkingLot.unparkVehicle("V1", VehicleType.CAR);
        expect(normalizeParkingOutput(billString)).toMatchSnapshot();
    })
    it('should throw error when trying to park a duplicate vehicle', () => {
        const layout = new AirportLayout();
        const billing = new AirportBillingStrategy();
        const parkingLot = new ParkingLotSystem(layout, billing);
        parkingLot.parkVehicle("V1", VehicleType.CAR);
        expect(() => parkingLot.parkVehicle("V1", VehicleType.CAR)).toThrow(new Error(ErrorEnums.DUPLICATE_VIN));
    });
})