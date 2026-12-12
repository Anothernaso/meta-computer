import { IMetaKernel, MetaKernelFactory } from "./kernel.ts";
import { MetaMemory } from "./hardware/mod.ts";

export class MetaBootManager {
	private readonly memory: MetaMemory;

	private kernel: IMetaKernel | null;

	constructor(memory: MetaMemory) {
		this.memory = memory;

		this.kernel = null;
	}

	boot(kernelFactory: MetaKernelFactory) {
		// TODO: Stop the kernel before booting again,
		//       and reset memory.

		this.kernel = kernelFactory.build(this.memory)
	}

	// TODO: Add shutdown method
}
