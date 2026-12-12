import { MetaCPURegisters } from "./registers.ts";

export class CPUCoreState {
	private readonly registerBuffer: ArrayBuffer

	constructor() {
		this.registerBuffer = new ArrayBuffer(MetaCPURegisters.LastByte.offset + 1);
	}
}
