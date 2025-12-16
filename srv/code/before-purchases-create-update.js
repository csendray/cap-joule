/**
 * The custom logic attached to the Purchases entity to validate the purchase value before CREATE and UPDATE events.
 * @Before(event = { "CREATE","UPDATE" }, entity = "z_joule_actSrv.Purchases")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(request) {
  const { Purchases, Products } = cds.entities;
  
  const { purchaseValue, selectedProduct_ID } = request.data;

  // Ensure purchaseValue and selectedProduct_ID are defined
  if (purchaseValue === undefined || selectedProduct_ID === undefined) {
    request.reject(400, 'Purchase value and selected product must be provided.');
    return;
  }

  // Fetch the product details to validate the purchase value
  const product = await SELECT.one.from(Products).where({ ID: selectedProduct_ID });

  // Ensure the product exists
  if (!product) {
    request.reject(404, 'Selected product not found.');
    return;
  }

  // Validate the purchase value against the product price
  if (purchaseValue < product.price) {
    request.reject(400, `Purchase value must be at least the product price of ${product.price}.`);
  }
};
