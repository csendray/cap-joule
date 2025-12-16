sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zjouleact/purchases/test/integration/pages/ProductsList",
	"zjouleact/purchases/test/integration/pages/ProductsObjectPage",
	"zjouleact/purchases/test/integration/pages/PurchasesObjectPage"
], function (JourneyRunner, ProductsList, ProductsObjectPage, PurchasesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zjouleact/purchases') + '/test/flpSandbox.html#zjouleactpurchases-tile',
        pages: {
			onTheProductsList: ProductsList,
			onTheProductsObjectPage: ProductsObjectPage,
			onThePurchasesObjectPage: PurchasesObjectPage
        },
        async: true
    });

    return runner;
});

