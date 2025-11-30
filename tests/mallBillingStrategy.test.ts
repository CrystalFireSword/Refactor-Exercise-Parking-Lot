import Vehicle from "../vehicles/Vehicle.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import { ErrorEnums } from "../validation/errorEnums.js";
import MallBillingStrategy from "../billingStrategies/mallBilling/mallBillingStrategy.js";

describe("calculateFeeForMallBillingStrategy", () => {
    const mallBilling = new MallBillingStrategy();
    it("should calculate the parking fee for a motorcycle", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = mallBilling.calculateFee(1.5, motorcycle);
        expect(fee).toBe(10);
    });

    it("should calculate the parking fee for a scooter", () => {
        const scooter = new Vehicle("V1", VehicleType.SCOOTER);
        const fee = mallBilling.calculateFee(1.5, scooter);
        expect(fee).toBe(10);
    });

    it("should calculate the parking fee for a car", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = mallBilling.calculateFee(1.5, car);
        expect(fee).toBe(20);
    });

    it("should calculate the parking fee for an SUV", () => {
        const suv = new Vehicle("V1", VehicleType.SUV);
        const fee = mallBilling.calculateFee(1.5, suv);
        expect(fee).toBe(20);
    });

    it("should calculate the parking fee for a bus", () => {
        const bus = new Vehicle("V1", VehicleType.BUS);
        const fee = mallBilling.calculateFee(1.5, bus);
        expect(fee).toBe(50);
    });

    it("should calculate the parking fee for a truck", () => {
        const truck = new Vehicle("V1", VehicleType.TRUCK);
        const fee = mallBilling.calculateFee(1.5, truck);
        expect(fee).toBe(50);
    });

    it("should throw invalid time error for negative time", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        expect(() => mallBilling.calculateFee(-1, motorcycle)).toThrow(new Error(ErrorEnums.INVALID_TIME_ERROR));
    });
});
