sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zjouleact/customers/test/integration/pages/CustomersList",
	"zjouleact/customers/test/integration/pages/CustomersObjectPage"
], function (JourneyRunner, CustomersList, CustomersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zjouleact/customers') + '/test/flpSandbox.html#zjouleactcustomers-tile',
        pages: {
			onTheCustomersList: CustomersList,
			onTheCustomersObjectPage: CustomersObjectPage
        },
        async: true
    });

    return runner;
});

