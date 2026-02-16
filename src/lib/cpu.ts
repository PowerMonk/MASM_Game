export type RegisterName = "AX" | "BX" | "CX" | "DX";

export interface CpuState {
  AX: number;
  BX: number;
  CX: number;
  DX: number;
}

export interface ExecutionResult {
  newState: CpuState;
  changedRegister: RegisterName;
  description: { es: string; en: string };
}

export function createInitialState(): CpuState {
  return { AX: 0, BX: 0, CX: 0, DX: 0 };
}

export function formatHex(value: number): string {
  return (value & 0xffff).toString(16).toUpperCase().padStart(4, "0") + "h";
}

export function parseHexAnswer(input: string): string {
  let cleaned = input.trim().toLowerCase();
  cleaned = cleaned.replace(/h$/, "");
  cleaned = cleaned.replace(/^0x/, "");
  const num = parseInt(cleaned, 16);
  if (isNaN(num)) return "";
  return (num & 0xffff).toString(16).toUpperCase().padStart(4, "0") + "h";
}

export function mov(
  state: CpuState,
  register: RegisterName,
  value: number | RegisterName,
): ExecutionResult {
  const newState = { ...state };
  const resolvedValue = typeof value === "number" ? value : state[value];
  newState[register] = resolvedValue & 0xffff;
  return {
    newState,
    changedRegister: register,
    description: {
      es: `MOV ${register}, ${typeof value === "number" ? formatHex(value) : value} -> ${register} = ${formatHex(newState[register])}`,
      en: `MOV ${register}, ${typeof value === "number" ? formatHex(value) : value} -> ${register} = ${formatHex(newState[register])}`,
    },
  };
}

export function add(
  state: CpuState,
  register: RegisterName,
  value: number | RegisterName,
): ExecutionResult {
  const newState = { ...state };
  const resolvedValue = typeof value === "number" ? value : state[value];
  const oldValue = state[register];
  newState[register] = (oldValue + resolvedValue) & 0xffff;
  return {
    newState,
    changedRegister: register,
    description: {
      es: `ADD ${register}, ${typeof value === "number" ? formatHex(resolvedValue) : value} -> ${register}: ${formatHex(oldValue)} + ${formatHex(resolvedValue)} = ${formatHex(newState[register])}`,
      en: `ADD ${register}, ${typeof value === "number" ? formatHex(resolvedValue) : value} -> ${register}: ${formatHex(oldValue)} + ${formatHex(resolvedValue)} = ${formatHex(newState[register])}`,
    },
  };
}

export function sub(
  state: CpuState,
  register: RegisterName,
  value: number | RegisterName,
): ExecutionResult {
  const newState = { ...state };
  const resolvedValue = typeof value === "number" ? value : state[value];
  const oldValue = state[register];
  newState[register] = (oldValue - resolvedValue) & 0xffff;
  return {
    newState,
    changedRegister: register,
    description: {
      es: `SUB ${register}, ${typeof value === "number" ? formatHex(resolvedValue) : value} -> ${register}: ${formatHex(oldValue)} - ${formatHex(resolvedValue)} = ${formatHex(newState[register])}`,
      en: `SUB ${register}, ${typeof value === "number" ? formatHex(resolvedValue) : value} -> ${register}: ${formatHex(oldValue)} - ${formatHex(resolvedValue)} = ${formatHex(newState[register])}`,
    },
  };
}

export function inc(state: CpuState, register: RegisterName): ExecutionResult {
  const newState = { ...state };
  const oldValue = state[register];
  newState[register] = (oldValue + 1) & 0xffff;
  return {
    newState,
    changedRegister: register,
    description: {
      es: `INC ${register} -> ${register}: ${formatHex(oldValue)} + 1 = ${formatHex(newState[register])}`,
      en: `INC ${register} -> ${register}: ${formatHex(oldValue)} + 1 = ${formatHex(newState[register])}`,
    },
  };
}

export function dec(state: CpuState, register: RegisterName): ExecutionResult {
  const newState = { ...state };
  const oldValue = state[register];
  newState[register] = (oldValue - 1) & 0xffff;
  return {
    newState,
    changedRegister: register,
    description: {
      es: `DEC ${register} -> ${register}: ${formatHex(oldValue)} - 1 = ${formatHex(newState[register])}`,
      en: `DEC ${register} -> ${register}: ${formatHex(oldValue)} - 1 = ${formatHex(newState[register])}`,
    },
  };
}

export type InstructionFn =
  | typeof mov
  | typeof add
  | typeof sub
  | typeof inc
  | typeof dec;

export function executeFromExecution(
  state: CpuState,
  execution: {
    operation: string;
    register: RegisterName;
    value?: number | RegisterName;
  },
): ExecutionResult {
  switch (execution.operation) {
    case "mov":
      return mov(state, execution.register, execution.value!);
    case "add":
      return add(state, execution.register, execution.value!);
    case "sub":
      return sub(state, execution.register, execution.value!);
    case "inc":
      return inc(state, execution.register);
    case "dec":
      return dec(state, execution.register);
    default:
      throw new Error(`Unknown operation: ${execution.operation}`);
  }
}
