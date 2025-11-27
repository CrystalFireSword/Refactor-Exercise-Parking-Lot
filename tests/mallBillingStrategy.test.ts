import MallBillingStrategy from "../billingStrategies/mallBillingStrategy.js";
import Car from "../vehicles/Car.js";

describe('calculateFee', () => {
    it('should return the calculated fee', () => {
        const mallBillingStrategy = new MallBillingStrategy();
        const car = new Car('wagenR')
        const charge = mallBillingStrategy.calculateFee(1.6, car)
        expect(charge).toBe(32)
    })
})