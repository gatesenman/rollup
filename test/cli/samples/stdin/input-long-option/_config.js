module.exports = defineTest({
	description: 'reads stdin when --input is followed by a space-separated dash',
	skipIfWindows: true,
	command: `echo "0 && fail() || console.log('PASS');" | rollup --format es --input -`
});
