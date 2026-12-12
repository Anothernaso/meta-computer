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

export type CPURegisterData = {
	offset: number;
	size: number;
}

export const CPURegisters = {
	Operation: {
		offset: OperationOffset,
		size: OperationSize
	} as CPURegisterData,

	IO8A: {
		offset: IO8AOffset,
		size: IO8ASize
	} as CPURegisterData,

	IO8B: {
		offset: IO8BOffset,
		size: IO8BSize
	} as CPURegisterData,

	IO16A: {
		offset: IO16AOffset,
		size: IO16ASize
	} as CPURegisterData,

	IO16B: {
		offset: IO16BOffset,
		size: IO16BSize
	} as CPURegisterData,

	IO32A: {
		offset: IO32AOffset,
		size: IO32ASize
	} as CPURegisterData,

	IO32B: {
		offset: IO32BOffset,
		size: IO32BSize
	} as CPURegisterData,

	IO64A: {
		offset: IO64AOffset,
		size: IO64ASize
	} as CPURegisterData,

	IO64B: {
		offset: IO64BOffset,
		size: IO64BSize
	} as CPURegisterData,

	IO128A: {
		offset: IO128AOffset,
		size: IO128ASize
	} as CPURegisterData,

	IO128B: {
		offset: IO128BOffset,
		size: IO128BSize
	} as CPURegisterData,

} as const;
