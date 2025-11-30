import MallParkingLayout from "../parkingLayouts/mallLayout.js";
import { VehicleType } from "../vehicles/vehicleType.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { ErrorEnums } from "../validation/errorEnums.js";

describe("testParkVehicle", () => {

    it("should park a bus and return parking parkingTicket", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.HEAVY_VEHICLE]!;
        const before = manager["available"].length;

        const parkingTicket = mall.parkVehicle("V1", VehicleType.BUS);

        expect(typeof parkingTicket).toBe("string")
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park a truck and return parking parkingTicket", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.HEAVY_VEHICLE]!;
        const before = manager["available"].length;

        const parkingTicket = mall.parkVehicle("V1", VehicleType.TRUCK);

        expect(typeof parkingTicket).toBe("string")
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park a car and return parking parkingTicket", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.FOUR_WHEELER]!;
        const before = manager["available"].length;

        const parkingTicket = mall.parkVehicle("V1", VehicleType.CAR);

        expect(typeof parkingTicket).toBe("string")
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park an suv and return parking parkingTicket", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.FOUR_WHEELER]!;
        const before = manager["available"].length;

        const parkingTicket = mall.parkVehicle("V1", VehicleType.SUV);

        expect(typeof parkingTicket).toBe("string")
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park a motorcycle and return parking parkingTicket", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.TWO_WHEELER]!;
        const before = manager["available"].length;

        const parkingTicket = mall.parkVehicle("V1", VehicleType.MOTORCYCLE);

        expect(typeof parkingTicket).toBe("string")
        
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should park a scooter and return parking parkingTicket", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.TWO_WHEELER]!;
        const before = manager["available"].length;

        const parkingTicket = mall.parkVehicle("V1", VehicleType.SCOOTER);

        expect(typeof parkingTicket).toBe("string")
        expect(manager["available"].length).toBe(before - 1);
    });

    it("should return 'no empty slots' error for filled parking lot", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.TWO_WHEELER]!;

        // fill all 100 two-wheeler slots and check if it gives error
        for (let i = 0; i < 100; i++) {
            mall.parkVehicle("V" + i, VehicleType.MOTORCYCLE);
        }

        expect(() => mall.parkVehicle("VN", VehicleType.MOTORCYCLE)).toThrow(ErrorEnums.NO_EMPTY_SLOTS);
    });

    it("should throw 'duplicate vehicle id' error when parking a vehicle with same VIN and type", () => {
        const mall = new MallParkingLayout();

        mall.parkVehicle("V1", VehicleType.CAR);

        expect(() => mall.parkVehicle("V1", VehicleType.CAR)).toThrow(new Error(ErrorEnums.DUPLICATE_VIN));
    });

    it('should reduce two wheelers parking lot availability by 2 when parking motorcycle and scooter', () => {
        const mall = new MallParkingLayout();

        const vehicleManager = mall.availabilityManager[VehicleCategory.TWO_WHEELER]!;
        const before = vehicleManager["available"].length

        const ticket1 = mall.parkVehicle("V1", VehicleType.MOTORCYCLE);
        const ticket2 = mall.parkVehicle("V2", VehicleType.SCOOTER);

        expect(typeof ticket1).toBe("string");
        expect(typeof ticket2).toBe("string");

        expect(vehicleManager["available"].length).toBe(before - 2);
    });

});


describe("testUnparkVehicle", () => {

    it("should unpark a bus and return vehicle and unparking time", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.HEAVY_VEHICLE]!;

        mall.parkVehicle("V1", VehicleType.BUS);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = mall.unparkVehicle("V1", VehicleType.BUS);

        expect(vehicle.vin).toBe("V1");
        expect(vehicle.type).toBe(VehicleType.BUS);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark a truck and return vehicle and unparking time", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.HEAVY_VEHICLE]!;

        mall.parkVehicle("V1", VehicleType.TRUCK);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = mall.unparkVehicle("V1", VehicleType.TRUCK);

        expect(vehicle.type).toBe(VehicleType.TRUCK);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark a car and return vehicle and unparking time", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.FOUR_WHEELER]!;

        mall.parkVehicle("V1", VehicleType.CAR);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = mall.unparkVehicle("V1", VehicleType.CAR);

        expect(vehicle.type).toBe(VehicleType.CAR);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark an suv and return vehicle and unparking time", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.FOUR_WHEELER]!;

        mall.parkVehicle("V1", VehicleType.SUV);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = mall.unparkVehicle("V1", VehicleType.SUV);

        expect(vehicle.type).toBe(VehicleType.SUV);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark a motorcycle and return vehicle and unparking time", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.TWO_WHEELER]!;

        mall.parkVehicle("V1", VehicleType.MOTORCYCLE);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = mall.unparkVehicle("V1", VehicleType.MOTORCYCLE);

        expect(vehicle.type).toBe(VehicleType.MOTORCYCLE);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

    it("should unpark a scooter and return vehicle and unparking time", () => {
        const mall = new MallParkingLayout();
        const manager = mall.availabilityManager[VehicleCategory.TWO_WHEELER]!;

        mall.parkVehicle("V1", VehicleType.SCOOTER);
        const before = manager["available"].length;

        const { vehicle, unparkTime } = mall.unparkVehicle("V1", VehicleType.SCOOTER);

        expect(vehicle.type).toBe(VehicleType.SCOOTER);
        expect(unparkTime).toBeInstanceOf(Date)
        expect(manager["available"].length).toBe(before + 1);
    });

});
