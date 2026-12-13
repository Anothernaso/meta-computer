import { IWorkerLike, WorkerFactory } from '@meta-computer/worker-like';

const workerScript = new URL('./worker/mod.ts', import.meta.url);

// TODO: Replace `any` types with static typing.
export function createMetaCPUCoreWorker(factory: WorkerFactory): IWorkerLike<any, any> {
	return factory.build(workerScript.toString());
}
