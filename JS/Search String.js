var searchParams = {};
window.location.search.slice(1).split('&').forEach(function (arg) {

	if (arg) {
		const newValue = arg.split('=');

		if (newValue.length === 1) newValue[1] = '';
		searchParams[decodeURIComponent(newValue[0])] =
			decodeURIComponent(newValue[1]).replace(/</g, '');
	}
});
