import { MetaMemory } from "./hardware/mod.ts";

export interface IMetaKernel { }

export abstract class MetaKernelFactory {
	public constructor() { }

	public abstract build(memory: MetaMemory): IMetaKernel;
}
