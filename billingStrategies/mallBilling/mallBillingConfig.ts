import { VehicleCategory } from "../../vehicles/vehicleCategory.js"
import { IntervalType } from "../intervalTypeEnum.js"
import type { FeeConditions } from "../feeConditions.js"
export const mallCostMap: Partial<Record<VehicleCategory, FeeConditions[]>> =
{
    [VehicleCategory.TWO_WHEELER]: [
        { interval: [0, null], fee: 10, type: IntervalType.FLAT }
    ],
    [VehicleCategory.FOUR_WHEELER]: [
        { interval: [0, null], fee: 20, type: IntervalType.FLAT }
    ],
    [VehicleCategory.HEAVY_VEHICLE]: [
        { interval: [0, null], fee: 50, type: IntervalType.FLAT }
    ]
} as const