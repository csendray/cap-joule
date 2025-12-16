sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zjouleact/redemptions/test/integration/pages/ProductsList",
	"zjouleact/redemptions/test/integration/pages/ProductsObjectPage"
], function (JourneyRunner, ProductsList, ProductsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zjouleact/redemptions') + '/test/flpSandbox.html#zjouleactredemptions-tile',
        pages: {
			onTheProductsList: ProductsList,
			onTheProductsObjectPage: ProductsObjectPage
        },
        async: true
    });

    return runner;
});

