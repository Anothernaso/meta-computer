import { IMetaKernel, MetaKernelFactory, MetaMemory } from "@meta-computer/core";

export class DefaultMetaKernel implements IMetaKernel {
	private memory: MetaMemory;

	constructor(memory: MetaMemory) {
		this.memory = memory;
	}
}

export class DefaultMetaKernelFactory extends MetaKernelFactory {
	public build(memory: MetaMemory): IMetaKernel {
		return new DefaultMetaKernel(memory);
	}
}
