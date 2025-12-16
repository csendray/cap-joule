namespace z_joule_act;
using { cuid, Currency } from '@sap/cds/common';

@assert.unique: { customerNumber: [customerNumber] }
entity Customers : cuid {
  name: String(100);
  email: String(100);
  customerNumber: Integer @mandatory;
  totalPurchaseValue: Integer;
  totalRewardPoints: Integer;
  totalRedeemedRewardPoints: Integer;
  purchases: Association to many Purchases on purchases.customer = $self;
  redemptions: Association to many Redemptions on redemptions.customer = $self;
}

entity Products : cuid {
  name: String(100);
  description: String(500);
  price: Integer;
  Currency: Currency;
  purchases: Association to many Purchases on purchases.selectedProduct = $self;
}

entity Purchases : cuid {
  purchaseValue: Integer;
  Currency: Currency;
  rewardPoints: Integer;
  customer: Association to Customers;
  selectedProduct: Association to Products;
}

entity Redemptions : cuid {
  redeemedAmount: Integer;
  customer: Association to Customers;
}



