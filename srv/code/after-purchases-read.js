/**
 * The custom logic attached to the Purchases entity to calculate reward points and update total purchase values after a READ event.
 * @After(event = { "READ" }, entity = "z_joule_actSrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(results, request) {
    const { Customers } = cds.entities;

    if (!results) return;

    // Ensure results is an array
    if (!Array.isArray(results)) {
        results = [results];
    }

    for (const purchase of results) {
        if (!purchase || !purchase.customer_ID || !purchase.purchaseValue) continue;

        // Calculate reward points based on purchase value
        purchase.rewardPoints = Math.floor(purchase.purchaseValue / 10); // Example: 1 reward point per 10 currency units

        // Update the customer's total purchase value and total reward points
        const customerUpdate = {
            totalPurchaseValue: { '+=': purchase.purchaseValue },
            totalRewardPoints: { '+=': purchase.rewardPoints }
        };

        await UPDATE(Customers).set(customerUpdate).where({ ID: purchase.customer_ID });
    }
}
