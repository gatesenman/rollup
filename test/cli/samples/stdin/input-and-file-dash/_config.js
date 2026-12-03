module.exports = defineTest({
	description:
		'reads stdin and writes stdout when both --input and --file use a space-separated dash',
	skipIfWindows: true,
	command: `echo "0 && fail() || console.log('PASS');" | rollup --format es --input - --file -`
});
