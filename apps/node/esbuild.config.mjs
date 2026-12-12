import { build } from "esbuild";

const result = await build({
	entryPoints: ['build/main.js'],
	outdir: 'dist',

	bundle: true,
	minify: true,
	treeShaking: true,
	splitting: true,

	platform: 'node',
	target: 'esnext',
	format: 'esm',

	metafile: true,

	packages: 'bundle',
});

console.log(result.metafile.outputs);
