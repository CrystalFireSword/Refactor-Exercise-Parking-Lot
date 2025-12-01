import ParkingLayout from "./parkingLayout.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { VehicleManager } from "./vehicleLayoutManager.js";

class StadiumParkingLayout extends ParkingLayout {
    constructor() {
        super(
            {
                [VehicleCategory.TWO_WHEELER]: new VehicleManager(1000),
                [VehicleCategory.FOUR_WHEELER]: new VehicleManager(1500)
            }
        )
    }
}

export default StadiumParkingLayout