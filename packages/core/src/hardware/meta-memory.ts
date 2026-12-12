export class MetaMemory {
	private readonly buffer: SharedArrayBuffer;

	constructor(
		memorySize: number,
	) {
		this.buffer = new SharedArrayBuffer(memorySize);
	}
}
