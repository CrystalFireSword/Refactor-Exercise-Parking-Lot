import StadiumParkingLayout from "../parkingLayouts/stadiumLayout.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { ErrorEnums } from "../validation/errorEnums.js";

describe("testParkVehicleStadiumLayout", () => {

    it("should park a car and return parking ticket", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.FOUR_WHEELER]!;
        const before = manager["available"].length;

        const ticket = stadium.parkVehicle("V1", VehicleType.CAR);

        expect(typeof ticket).toBe("string");
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park an suv and return parking ticket", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.FOUR_WHEELER]!;
        const before = manager["available"].length;

        const ticket = stadium.parkVehicle("V1", VehicleType.SUV);

        expect(typeof ticket).toBe("string");
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park a motorcycle and return parking ticket", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.TWO_WHEELER]!;
        const before = manager["available"].length;

        const ticket = stadium.parkVehicle("V1", VehicleType.MOTORCYCLE);

        expect(typeof ticket).toBe("string");
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park a scooter and return parking ticket", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.TWO_WHEELER]!;
        const before = manager["available"].length;

        const ticket = stadium.parkVehicle("V1", VehicleType.SCOOTER);

        expect(typeof ticket).toBe("string");
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should throw error when trying to park a truck", () => {
        const stadium = new StadiumParkingLayout();

        expect(() => stadium.parkVehicle("V1", VehicleType.TRUCK))
            .toThrow(new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND));
    });

    it("should throw error when trying to park a bus", () => {
        const stadium = new StadiumParkingLayout();

        expect(() => stadium.parkVehicle("V1", VehicleType.BUS))
            .toThrow(new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND));
    });

    it("should throw 'duplicate VIN' error when parking vehicle with same ID and type", () => {
        const stadium = new StadiumParkingLayout();

        stadium.parkVehicle("V1", VehicleType.CAR);
        expect(() => stadium.parkVehicle("V1", VehicleType.CAR))
            .toThrow(new Error(ErrorEnums.DUPLICATE_VIN));
    });

    it("should reduce two wheelers availability length by 2 when parking motorcycle and scooter", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.TWO_WHEELER]!;
        const before = manager["available"].length;

        const t1 = stadium.parkVehicle("V1", VehicleType.MOTORCYCLE);
        const t2 = stadium.parkVehicle("V2", VehicleType.SCOOTER);

        expect(typeof t1).toBe("string");
        expect(typeof t2).toBe("string");
        expect(manager["available"].length).toBe(before - 2);
    });

});
describe("testUnparkVehicleStadiumLayout", () => {

    it("should unpark a car and return vehicle + unpark time", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.FOUR_WHEELER]!;

        stadium.parkVehicle("V1", VehicleType.CAR);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = stadium.unparkVehicle("V1", VehicleType.CAR);

        expect(vehicle.vin).toBe("V1");
        expect(vehicle.type).toBe(VehicleType.CAR);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark an suv and return vehicle + unpark time", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.FOUR_WHEELER]!;

        stadium.parkVehicle("V1", VehicleType.SUV);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = stadium.unparkVehicle("V1", VehicleType.SUV);

        expect(vehicle.type).toBe(VehicleType.SUV);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark a motorcycle and return vehicle + unpark time", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.TWO_WHEELER]!;

        stadium.parkVehicle("V1", VehicleType.MOTORCYCLE);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = stadium.unparkVehicle("V1", VehicleType.MOTORCYCLE);

        expect(vehicle.type).toBe(VehicleType.MOTORCYCLE);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark a scooter and return vehicle + unpark time", () => {
        const stadium = new StadiumParkingLayout();
        const manager = stadium.availabilityManager[VehicleCategory.TWO_WHEELER]!;

        stadium.parkVehicle("V1", VehicleType.SCOOTER);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = stadium.unparkVehicle("V1", VehicleType.SCOOTER);

        expect(vehicle.type).toBe(VehicleType.SCOOTER);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should throw error when trying to unpark a truck", () => {
        const stadium = new StadiumParkingLayout();

        expect(() => stadium.unparkVehicle("V1", VehicleType.TRUCK)).toThrow(new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND));
    });

    it("should throw error when trying to unpark a bus", () => {
        const stadium = new StadiumParkingLayout();

        expect(() => stadium.unparkVehicle("V1", VehicleType.BUS)).toThrow(new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND));
    });

    it("should throw error when trying to unpark a valid vehicle type with a VIN that was never parked", () => {
        const stadium = new StadiumParkingLayout();
        expect(() => stadium.unparkVehicle("V1", VehicleType.CAR)).toThrow(new Error(ErrorEnums.VEHICLE_NOT_FOUND));
    });

});
