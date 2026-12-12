import { WorkerFactory } from '@meta-computer/worker-like';

export class MetaHardware {
	private readonly workerFactory: WorkerFactory;

	constructor(
		workerFactory: WorkerFactory,
		memorySize: number = 1024,
		cpuCores: number = 2,
	) {
		this.workerFactory = workerFactory;
	}
}
