import type { CpuState, RegisterName } from './cpu';

export interface ExerciseExecution {
  operation: 'mov' | 'add' | 'sub' | 'inc' | 'dec';
  register: RegisterName;
  value?: number | RegisterName;
}

export interface TokenExercise {
  type: 'token';
  instruction: string;
  goal: { es: string; en: string };
  availableTokens: string[];
  correctTokens: string[];
  initialState: CpuState;
  execution: ExerciseExecution;
}

export interface MultipleChoiceExercise {
  type: 'multiple-choice';
  instruction: string;
  question: { es: string; en: string };
  options: string[];
  correctIndex: number;
  initialState: CpuState;
  execution: ExerciseExecution;
}

export interface PredictExercise {
  type: 'predict';
  instruction: string;
  scenario: { es: string; en: string };
  correctAnswer: string;
  initialState: CpuState;
  execution: ExerciseExecution;
}

export type Exercise = TokenExercise | MultipleChoiceExercise | PredictExercise;

export const exercises: Record<string, Exercise[]> = {
  mov: [
    {
      type: 'token',
      instruction: 'mov',
      goal: {
        es: 'Mueve el valor 5 al registro AX.',
        en: 'Move the value 5 into the AX register.',
      },
      availableTokens: ['MOV', 'AX', '5', 'BX', 'ADD'],
      correctTokens: ['MOV', 'AX', '5'],
      initialState: { AX: 0, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'mov', register: 'AX', value: 5 },
    },
    {
      type: 'multiple-choice',
      instruction: 'mov',
      question: {
        es: 'Si se ejecuta MOV AX, 0007h, cual es el valor de AX?',
        en: 'If MOV AX, 0007h is executed, what is the value of AX?',
      },
      options: ['0005h', '0007h', '0000h', '0002h'],
      correctIndex: 1,
      initialState: { AX: 3, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'mov', register: 'AX', value: 7 },
    },
    {
      type: 'predict',
      instruction: 'mov',
      scenario: {
        es: 'AX = 0003h. Cual es el valor de AX despues de ejecutar MOV AX, 0009h?',
        en: 'AX = 0003h. What is the value of AX after executing MOV AX, 0009h?',
      },
      correctAnswer: '0009h',
      initialState: { AX: 3, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'mov', register: 'AX', value: 9 },
    },
  ],

  add: [
    {
      type: 'token',
      instruction: 'add',
      goal: {
        es: 'Suma 3 al registro AX.',
        en: 'Add 3 to the AX register.',
      },
      availableTokens: ['ADD', 'AX', '3', 'BX', 'MOV'],
      correctTokens: ['ADD', 'AX', '3'],
      initialState: { AX: 5, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'add', register: 'AX', value: 3 },
    },
    {
      type: 'multiple-choice',
      instruction: 'add',
      question: {
        es: 'Si AX = 0005h y se ejecuta ADD AX, 0003h, cual es el valor de AX?',
        en: 'If AX = 0005h and ADD AX, 0003h is executed, what is the value of AX?',
      },
      options: ['0003h', '0005h', '0008h', '0002h'],
      correctIndex: 2,
      initialState: { AX: 5, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'add', register: 'AX', value: 3 },
    },
    {
      type: 'predict',
      instruction: 'add',
      scenario: {
        es: 'AX = 0003h, BX = 0004h. Cual es el valor de AX despues de ejecutar ADD AX, BX?',
        en: 'AX = 0003h, BX = 0004h. What is the value of AX after executing ADD AX, BX?',
      },
      correctAnswer: '0007h',
      initialState: { AX: 3, BX: 4, CX: 0, DX: 0 },
      execution: { operation: 'add', register: 'AX', value: 'BX' },
    },
  ],

  sub: [
    {
      type: 'token',
      instruction: 'sub',
      goal: {
        es: 'Resta 2 del registro BX.',
        en: 'Subtract 2 from the BX register.',
      },
      availableTokens: ['SUB', 'BX', '2', 'AX', 'ADD'],
      correctTokens: ['SUB', 'BX', '2'],
      initialState: { AX: 0, BX: 8, CX: 0, DX: 0 },
      execution: { operation: 'sub', register: 'BX', value: 2 },
    },
    {
      type: 'multiple-choice',
      instruction: 'sub',
      question: {
        es: 'Si AX = 000Ah y se ejecuta SUB AX, 0003h, cual es el valor de AX?',
        en: 'If AX = 000Ah and SUB AX, 0003h is executed, what is the value of AX?',
      },
      options: ['000Dh', '0007h', '0003h', '000Ah'],
      correctIndex: 1,
      initialState: { AX: 10, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'sub', register: 'AX', value: 3 },
    },
    {
      type: 'predict',
      instruction: 'sub',
      scenario: {
        es: 'AX = 0008h, BX = 0003h. Cual es el valor de AX despues de ejecutar SUB AX, BX?',
        en: 'AX = 0008h, BX = 0003h. What is the value of AX after executing SUB AX, BX?',
      },
      correctAnswer: '0005h',
      initialState: { AX: 8, BX: 3, CX: 0, DX: 0 },
      execution: { operation: 'sub', register: 'AX', value: 'BX' },
    },
  ],

  inc: [
    {
      type: 'token',
      instruction: 'inc',
      goal: {
        es: 'Incrementa el registro CX.',
        en: 'Increment the CX register.',
      },
      availableTokens: ['INC', 'CX', 'DEC', 'AX', '1'],
      correctTokens: ['INC', 'CX'],
      initialState: { AX: 0, BX: 0, CX: 5, DX: 0 },
      execution: { operation: 'inc', register: 'CX' },
    },
    {
      type: 'multiple-choice',
      instruction: 'inc',
      question: {
        es: 'Si DX = 0004h y se ejecuta INC DX, cual es el valor de DX?',
        en: 'If DX = 0004h and INC DX is executed, what is the value of DX?',
      },
      options: ['0003h', '0004h', '0005h', '0006h'],
      correctIndex: 2,
      initialState: { AX: 0, BX: 0, CX: 0, DX: 4 },
      execution: { operation: 'inc', register: 'DX' },
    },
    {
      type: 'predict',
      instruction: 'inc',
      scenario: {
        es: 'AX = 000Fh. Cual es el valor de AX despues de ejecutar INC AX?',
        en: 'AX = 000Fh. What is the value of AX after executing INC AX?',
      },
      correctAnswer: '0010h',
      initialState: { AX: 15, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'inc', register: 'AX' },
    },
  ],

  dec: [
    {
      type: 'token',
      instruction: 'dec',
      goal: {
        es: 'Decrementa el registro AX.',
        en: 'Decrement the AX register.',
      },
      availableTokens: ['DEC', 'AX', 'INC', 'BX', '1'],
      correctTokens: ['DEC', 'AX'],
      initialState: { AX: 7, BX: 0, CX: 0, DX: 0 },
      execution: { operation: 'dec', register: 'AX' },
    },
    {
      type: 'multiple-choice',
      instruction: 'dec',
      question: {
        es: 'Si CX = 0003h y se ejecuta DEC CX, cual es el valor de CX?',
        en: 'If CX = 0003h and DEC CX is executed, what is the value of CX?',
      },
      options: ['0004h', '0002h', '0001h', '0003h'],
      correctIndex: 1,
      initialState: { AX: 0, BX: 0, CX: 3, DX: 0 },
      execution: { operation: 'dec', register: 'CX' },
    },
    {
      type: 'predict',
      instruction: 'dec',
      scenario: {
        es: 'BX = 0001h. Cual es el valor de BX despues de ejecutar DEC BX?',
        en: 'BX = 0001h. What is the value of BX after executing DEC BX?',
      },
      correctAnswer: '0000h',
      initialState: { AX: 0, BX: 1, CX: 0, DX: 0 },
      execution: { operation: 'dec', register: 'BX' },
    },
  ],
};
