/**
 * The custom logic attached to the Redemptions entity to deduct the redemption amount from the customer's total reward points and add it to their total redeemed points.
 * @On(event = { "foo" }, entity = "z_joule_actSrv.Redemptions")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(request) {
  const { Redemptions, Customers } = cds.entities;
  const { data } = request;

  if (!data || !data.customer_ID || !data.redeemedAmount) {
    return; // Exit if necessary data is not provided
  }

  const customerID = data.customer_ID;
  const redeemedAmount = data.redeemedAmount;

  // Fetch the customer record
  const customer = await SELECT.one.from(Customers).where({ ID: customerID });

  if (!customer) {
    return; // Exit if customer does not exist
  }

  // Calculate new reward points values
  const newTotalRewardPoints = customer.totalRewardPoints - redeemedAmount;
  const newTotalRedeemedRewardPoints = customer.totalRedeemedRewardPoints + redeemedAmount;

  // Update the customer record
  await UPDATE(Customers).set({
    totalRewardPoints: newTotalRewardPoints,
    totalRedeemedRewardPoints: newTotalRedeemedRewardPoints
  }).where({ ID: customerID });
};
