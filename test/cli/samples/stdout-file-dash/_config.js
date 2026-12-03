module.exports = defineTest({
	description: 'writes a single bundle to stdout when --file is a space-separated dash',
	spawnArgs: ['-i', 'main.js', '-f', 'es', '--file', '-']
});
