import ParkingLayout from "./parkingLayout.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { VehicleManager } from "./vehicleLayoutManager.js";

class MallParkingLayout extends ParkingLayout {
    constructor() {
        super(
            {
                [VehicleCategory.TWO_WHEELER]: new VehicleManager(100),
                [VehicleCategory.FOUR_WHEELER]: new VehicleManager(80),
                [VehicleCategory.HEAVY_VEHICLE]: new VehicleManager(40)
            }
        )
    }
}

export default MallParkingLayout