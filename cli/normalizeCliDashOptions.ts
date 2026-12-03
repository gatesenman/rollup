import { commandAliases } from '../src/utils/options/mergeOptions';

const DASH_VALUE_OPTIONS = ['input', 'file'] as const;

export function normalizeCliDashOptions(
	command: Record<string, unknown>,
	argv: readonly string[]
): void {
	recoverBareDashOptionValues(command, argv);
	if (command.file === '-') {
		delete command.file;
		delete command.o;
	}
}

function recoverBareDashOptionValues(
	command: Record<string, unknown>,
	argv: readonly string[]
): void {
	const leftover = command._;
	if (!Array.isArray(leftover)) {
		return;
	}
	for (const name of DASH_VALUE_OPTIONS) {
		if (command[name] !== true) {
			continue;
		}
		const optionIndex = findExactOptionIndex(argv, name);
		if (optionIndex === -1 || argv[optionIndex + 1] !== '-') {
			continue;
		}
		command[name] = '-';
		for (const [alias, target] of Object.entries(commandAliases)) {
			if (target === name) {
				command[alias] = '-';
			}
		}
		const leftoverIndex = leftover.indexOf('-');
		if (leftoverIndex !== -1) {
			leftover.splice(leftoverIndex, 1);
		}
	}
}

function findExactOptionIndex(argv: readonly string[], name: string): number {
	const longOption = `--${name}`;
	return argv.indexOf(longOption);
}
