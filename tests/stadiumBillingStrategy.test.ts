import StadiumBillingStrategy from "../billingStrategies/stadiumBilling/stadiumBillingStrategy.js";
import Vehicle from "../vehicles/Vehicle.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import { ErrorEnums } from "../validation/errorEnums.js";

describe("calculateFeeForStadiumBillingStrategy", () => {
    const stadiumBilling = new StadiumBillingStrategy();
    it("should calculate the parking fee for a motorcycle at time 0 - interval 1 [0,4)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = stadiumBilling.calculateFee(0, motorcycle);
        expect(fee).toBe(30);
    });

    it("should calculate the parking fee for a motorcycle at 2 hours - interval 1 [0,4)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = stadiumBilling.calculateFee(2, motorcycle);
        expect(fee).toBe(30);
    });

    it("should calculate the parking fee for a motorcycle at 4 hours - start of interval 2 [4,12)", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = stadiumBilling.calculateFee(4, motorcycle);
        expect(fee).toBe(90);
    });

    it("should calculate the parking fee for a scooter at 6 hours - interval 2 [4,12)", () => {
        const scooter = new Vehicle("V1", VehicleType.SCOOTER);
        const fee = stadiumBilling.calculateFee(6, scooter);
        expect(fee).toBe(90);
    });

    it("should calculate the parking fee for a scooter at 12 hours - start of hourly interval [12,inf)", () => {
        const scooter = new Vehicle("V1", VehicleType.SCOOTER);
        const fee = stadiumBilling.calculateFee(12, scooter);
        expect(fee).toBe(190);
    });

    it("should calculate the parking fee for a motorcycle at 15 hours - hourly billing interval", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        const fee = stadiumBilling.calculateFee(15, motorcycle);
        expect(fee).toBe(490);
    });

    it("should calculate the parking fee for a car at time 0 - interval 1 [0,4)", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = stadiumBilling.calculateFee(0, car);
        expect(fee).toBe(60);
    });

    it("should calculate the parking fee for a car at 4 hours - interval 2 [4,12)", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = stadiumBilling.calculateFee(4, car);
        expect(fee).toBe(180);
    });

    it("should calculate the parking fee for an SUV at 6 hours - interval 2 [4,12)", () => {
        const suv = new Vehicle("V1", VehicleType.SUV);
        const fee = stadiumBilling.calculateFee(6, suv);
        expect(fee).toBe(180);
    });

    it("should calculate the parking fee for a car at 12 hours - start of hourly interval [12,inf)", () => {
        const car = new Vehicle("V1", VehicleType.CAR);
        const fee = stadiumBilling.calculateFee(12, car);
        expect(fee).toBe(380);
    });

    it("should calculate the parking fee for an SUV at 15 hours - hourly interval", () => {
        const suv = new Vehicle("V1", VehicleType.SUV);
        const fee = stadiumBilling.calculateFee(15, suv);
        expect(fee).toBe(980);
    });

    it("should throw vehicle type not found for a truck", () => {
        const truck = new Vehicle("V1", VehicleType.TRUCK);
        expect(() => stadiumBilling.calculateFee(5, truck)).toThrow(new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND));
    });

    it("should throw invalid time error for negative time", () => {
        const motorcycle = new Vehicle("V1", VehicleType.MOTORCYCLE);
        expect(() => stadiumBilling.calculateFee(-1, motorcycle)).toThrow(new Error(ErrorEnums.INVALID_TIME_ERROR));
    });
});
