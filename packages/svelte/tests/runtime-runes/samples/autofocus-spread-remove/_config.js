import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	html: `
		<button id="true">true</button>
		<button id="false">false</button>
		<button id="null">null</button>
		<button id="remove">remove</button>
		<input autofocus="">
	`,

	async test({ assert, target }) {
		const input = /** @type {HTMLInputElement} */ (target.querySelector('input'));
		const click = (/** @type {string} */ id) => {
			/** @type {HTMLButtonElement} */ (target.querySelector('#' + id)).click();
			flushSync();
		};

		assert.equal(input.autofocus, true);
		assert.equal(input.hasAttribute('autofocus'), true);

		for (const state of ['false', 'null', 'remove']) {
			click(state);
			assert.equal(input.autofocus, false);
			assert.equal(input.hasAttribute('autofocus'), false);

			click('true');
			assert.equal(input.autofocus, true);
			assert.equal(input.hasAttribute('autofocus'), true);
		}
	}
});
