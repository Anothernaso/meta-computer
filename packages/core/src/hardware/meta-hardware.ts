import { WorkerFactory } from '@meta-computer/worker-like';
import { MetaMemory } from './meta-memory.ts';
import { MetaBootManager } from '../boot-manager.ts';

export class MetaHardware {
	private readonly workerFactory: WorkerFactory;
	private readonly memory: MetaMemory;

	private readonly bootManager: MetaBootManager

	constructor(
		workerFactory: WorkerFactory,
		memorySize: number = 1024,
		cpuCores: number = 2,
		// TODO: Take MetaKernelFactory as argument
	) {
		this.workerFactory = workerFactory;
		this.memory = new MetaMemory(memorySize);

		this.bootManager = new MetaBootManager(); // TODO: Pass MetaKernelFactory to constructor
	}
}
