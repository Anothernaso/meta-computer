import { WorkerFactory } from '@meta-computer/worker-like';
import { MetaMemory } from './meta-memory.ts';

export class MetaHardware {
	private readonly workerFactory: WorkerFactory;
	private readonly memory: MetaMemory;

	constructor(
		workerFactory: WorkerFactory,
		memorySize: number = 1024,
		cpuCores: number = 2,
	) {
		this.workerFactory = workerFactory;
		this.memory = new MetaMemory(memorySize);
	}
}
