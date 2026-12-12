import { IWorkerLike, WorkerFactory } from "@meta-computer/worker-like";

export class WebWorker<TInput, TOutput>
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
		const handler = (event: MessageEvent<TOutput>) => {
			callback(event.data);
		};

		this.worker.addEventListener("message", handler);

		return () => {
			this.worker.removeEventListener("message", handler);
		};
	}

	onError(
		callback: (error: Error) => void
	): () => void {
		const handler = (event: ErrorEvent) => {
			callback(new Error(event.message));
		};

		this.worker.addEventListener("error", handler);

		return () => {
			this.worker.removeEventListener("error", handler);
		};
	}

	async terminate(): Promise<void> {
		this.worker.terminate();
	}
}

export class WebWorkerFactory extends WorkerFactory {
	build<TInput, TOutput>(
		scriptUrl: string
	): IWorkerLike<TInput, TOutput> {
		const worker = new Worker(scriptUrl, { type: "module" });
		return new WebWorker<TInput, TOutput>(worker);
	}
}
