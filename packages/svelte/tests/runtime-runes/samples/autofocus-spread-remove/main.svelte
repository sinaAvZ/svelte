<script lang="ts">
	let attrs: Record<string, any> = $state({ autofocus: true });
</script>

<button id="true" onclick={() => (attrs = { autofocus: true })}>true</button>
<button id="false" onclick={() => (attrs = { autofocus: false })}>false</button>
<button id="null" onclick={() => (attrs = { autofocus: null })}>null</button>
<button id="remove" onclick={() => (attrs = {})}>remove</button>
<!-- svelte-ignore a11y_autofocus -->
<input {...attrs} />
