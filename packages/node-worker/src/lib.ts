import { IWorkerLike, WorkerFactory } from "@meta-computer/worker-like";
import { Worker } from "node:worker_threads";

export class NodeWorker<TInput, TOutput>
	implements IWorkerLike<TInput, TOutput> {

	constructor(
		private readonly worker: Worker
	) { }

	postMessage(message: TInput): void {
		this.worker.postMessage(message);
	}

	onMessage(
		callback: (message: TOutput) => void
	): () => void {
		const handler = (message: TOutput) => {
			callback(message);
		};

		this.worker.on("message", handler);

		return () => {
			this.worker.off("message", handler);
		};
	}

	onError(
		callback: (error: Error) => void
	): () => void {
		const handler = (error: Error) => {
			callback(error);
		};

		this.worker.on("error", handler);

		return () => {
			this.worker.off("error", handler);
		};
	}

	async terminate(): Promise<void> {
		await this.worker.terminate();
	}
}

export class NodeWorkerFactory extends WorkerFactory {
	build<TInput, TOutput>(
		scriptUrl: string
	): IWorkerLike<TInput, TOutput> {
		const worker = new Worker(scriptUrl);
		return new NodeWorker<TInput, TOutput>(worker);
	}
}
