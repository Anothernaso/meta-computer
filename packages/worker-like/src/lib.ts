export interface IWorkerLike<TInput, TOutput> {
	postMessage(message: TInput): void;

	onMessage(
		callback: (message: TOutput) => void
	): () => void;

	onError(
		callback: (error: Error) => void
	): () => void;

	terminate(): Promise<void>;
}
