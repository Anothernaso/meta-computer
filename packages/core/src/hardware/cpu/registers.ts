const OperationOffset = 0;
const OperationSize = 1;

const IO8AOffset = OperationOffset + OperationSize;
const IO8ASize = 1;

const IO8BOffset = IO8AOffset + IO8ASize;
const IO8BSize = 1;

const IO16AOffset = IO8BOffset + IO8BSize;
const IO16ASize = 2;

const IO16BOffset = IO16AOffset + IO16ASize;
const IO16BSize = 2;

const IO32AOffset = IO16BOffset + IO16BSize;
const IO32ASize = 4;

const IO32BOffset = IO32AOffset + IO32ASize;
const IO32BSize = 4;

const IO64AOffset = IO32BOffset + IO32BSize;
const IO64ASize = 8;

const IO64BOffset = IO64AOffset + IO64ASize;
const IO64BSize = 8;

const IO128AOffset = IO64BOffset + IO64BSize;
const IO128ASize = 16;

const IO128BOffset = IO128AOffset + IO128ASize;
const IO128BSize = 16;

const LastByteOffset = IO128BOffset + IO128BSize;
const LastByteSize = 0;

export type MetaCPURegisterData = {
	offset: number;
	size: number;
}

export const MetaCPURegisters = {
	Operation: {
		offset: OperationOffset,
		size: OperationSize
	} as MetaCPURegisterData,

	IO8A: {
		offset: IO8AOffset,
		size: IO8ASize
	} as MetaCPURegisterData,

	IO8B: {
		offset: IO8BOffset,
		size: IO8BSize
	} as MetaCPURegisterData,

	IO16A: {
		offset: IO16AOffset,
		size: IO16ASize
	} as MetaCPURegisterData,

	IO16B: {
		offset: IO16BOffset,
		size: IO16BSize
	} as MetaCPURegisterData,

	IO32A: {
		offset: IO32AOffset,
		size: IO32ASize
	} as MetaCPURegisterData,

	IO32B: {
		offset: IO32BOffset,
		size: IO32BSize
	} as MetaCPURegisterData,

	IO64A: {
		offset: IO64AOffset,
		size: IO64ASize
	} as MetaCPURegisterData,

	IO64B: {
		offset: IO64BOffset,
		size: IO64BSize
	} as MetaCPURegisterData,

	IO128A: {
		offset: IO128AOffset,
		size: IO128ASize
	} as MetaCPURegisterData,

	IO128B: {
		offset: IO128BOffset,
		size: IO128BSize
	} as MetaCPURegisterData,

	LastByte: {
		offset: LastByteOffset,
		size: LastByteSize
	} as MetaCPURegisterData

} as const;
