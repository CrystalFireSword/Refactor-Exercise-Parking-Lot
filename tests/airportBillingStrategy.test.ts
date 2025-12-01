import AirportBillingStrategy from "../billingStrategies/airportBilling/airportBillingStrategy.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import Vehicle from "../vehicles/Vehicle.js";
import { ErrorEnums } from "../validation/errorEnums.js";

describe("calculateFeeForAirportBillingStrategy", () => {
    const airportBilling = new AirportBillingStrategy();
    it("should calculate the parking fee for a motorcycle at time 0 - interval 1 [0,1)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = airportBilling.calculateFee(0, motorcycle);
        expect(fee).toBe(0);
    });
    it("should calculate the parking fee for a motorcycle in interval 1 - [0,1)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = airportBilling.calculateFee(0.5, motorcycle);
        expect(fee).toBe(0);
    });
    it("should calculate the parking fee for a motorcycle endge case - just below 1 hour (0.99)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = airportBilling.calculateFee(0.99, motorcycle);
        expect(fee).toBe(0);
    });
    it("should calculate the parking fee for a motorcycle at time 1 hour - start of interval 2 [1,8)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = airportBilling.calculateFee(1, motorcycle);
        expect(fee).toBe(40);
    });

    it("should calculate the parking fee for a motorcycle in interval 2 - [1,8)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = airportBilling.calculateFee(5, motorcycle);
        expect(fee).toBe(40);
    });

    it("should calculate the parking fee for a scooter at edge case - 8 hours ", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = airportBilling.calculateFee(8, motorcycle);
        expect(fee).toBe(60);
    });

    it("should calculate the parking fee for a scooter in interval 3 - [8,24)", () => {
        const scooter = new Vehicle("V1", VehicleType.SCOOTER);
        const fee = airportBilling.calculateFee(12, scooter);
        expect(fee).toBe(60);
    });

    it("should calculate the parking fee for a motorcycle in interval 4 - [24,inf) ", () => {
        const scooter = new Vehicle("V1", VehicleType.SCOOTER);
        const fee = airportBilling.calculateFee(30, scooter);
        expect(fee).toBe(160);
    });
    it("should calculate the parking fee for a scooter at 24 hours (start of daily interval)", () => {
        const scooter = new Vehicle("V1", VehicleType.SCOOTER);
        const fee = airportBilling.calculateFee(24, scooter);
        expect(fee).toBe(80);
    });

    //////////////////////////////

    it("should calculate the parking fee for a car at time 0 - interval 1 [0,12)", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = airportBilling.calculateFee(0, car);
        expect(fee).toBe(60);
    });

    it("should calculate the parking fee for a car in interval 1", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = airportBilling.calculateFee(5, car);
        expect(fee).toBe(60);
    });

    it("should calculate the parking fee for a car at 12 hours - edge case, start of interval 2 - [12,24)", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = airportBilling.calculateFee(12, car);
        expect(fee).toBe(80);
    });

    it("should calculate the parking fee for a car in daily interval", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = airportBilling.calculateFee(25, car);
        expect(fee).toBe(200);
    });

    it("should calculate the parking fee for an SUV at 12 hours - start of interval 2 [12,24)", () => {
        const suv = new Vehicle("V1", VehicleType.SUV);
        const fee = airportBilling.calculateFee(12, suv);
        expect(fee).toBe(80);
    });

    it("should calculate the parking fee for an SUV in daily  billinginterval", () => {
        const suv = new Vehicle("V1", VehicleType.SUV);
        const fee = airportBilling.calculateFee(55, suv);
        expect(fee).toBe(300);
    });

    it("should throw Vehicle type not found for a truck", () => {
        const truck = new Vehicle("V1", VehicleType.TRUCK);
        expect(() => airportBilling.calculateFee(5, truck)).toThrow(new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND));
    });

    it("should throw invalid time error for negative time", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        expect(() => airportBilling.calculateFee(-1, motorcycle)).toThrow(new Error(ErrorEnums.INVALID_TIME_ERROR));
    });
});
