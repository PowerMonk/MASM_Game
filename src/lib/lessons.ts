export interface Lesson {
  id: string;
  category: 'register' | 'instruction';
  topicKey: string;
  title: { es: string; en: string };
  paragraphs: { es: string[]; en: string[] };
  codeExample: string;
  codeExplanation: { es: string; en: string };
  practiceLink: string;
}

export const lessons: Lesson[] = [
  {
    id: 'ax',
    category: 'register',
    topicKey: 'topic.ax',
    title: {
      es: 'AX - Registro Acumulador',
      en: 'AX - Accumulator Register',
    },
    paragraphs: {
      es: [
        'El registro AX es el acumulador principal del procesador 8086. Es el registro mas utilizado en operaciones aritmeticas y logicas.',
        'AX es un registro de 16 bits que puede dividirse en dos registros de 8 bits: AH (byte alto) y AL (byte bajo). Muchas instrucciones estan optimizadas para usar AX, generando codigo mas compacto.',
        'Se usa frecuentemente como destino de operaciones de multiplicacion, division y entrada/salida.',
      ],
      en: [
        'The AX register is the primary accumulator of the 8086 processor. It is the most frequently used register in arithmetic and logic operations.',
        'AX is a 16-bit register that can be split into two 8-bit registers: AH (high byte) and AL (low byte). Many instructions are optimized to use AX, resulting in more compact code.',
        'It is frequently used as the destination for multiplication, division, and I/O operations.',
      ],
    },
    codeExample: `MOV AX, 0005h   ; AX = 0005h
ADD AX, 0003h   ; AX = 0008h`,
    codeExplanation: {
      es: 'Primero se carga el valor 0005h en AX con MOV. Luego, ADD suma 0003h al valor existente, resultando en 0008h.',
      en: 'First, the value 0005h is loaded into AX with MOV. Then, ADD adds 0003h to the existing value, resulting in 0008h.',
    },
    practiceLink: '/practice',
  },
  {
    id: 'bx',
    category: 'register',
    topicKey: 'topic.bx',
    title: {
      es: 'BX - Registro Base',
      en: 'BX - Base Register',
    },
    paragraphs: {
      es: [
        'El registro BX se conoce como el registro base. Su funcion principal es servir como puntero base para acceder a posiciones de memoria.',
        'Al igual que AX, BX es un registro de 16 bits divisible en BH (byte alto) y BL (byte bajo).',
        'BX es el unico registro de proposito general que puede usarse para direccionamiento indirecto de memoria en el 8086.',
      ],
      en: [
        'The BX register is known as the base register. Its primary function is to serve as a base pointer for accessing memory locations.',
        'Like AX, BX is a 16-bit register that can be split into BH (high byte) and BL (low byte).',
        'BX is the only general-purpose register that can be used for indirect memory addressing in the 8086.',
      ],
    },
    codeExample: `MOV BX, 000Ah   ; BX = 000Ah
ADD BX, 0005h   ; BX = 000Fh`,
    codeExplanation: {
      es: 'Se carga el valor 000Ah en BX. Luego se suma 0005h, resultando en 000Fh almacenado en BX.',
      en: 'The value 000Ah is loaded into BX. Then 0005h is added, resulting in 000Fh stored in BX.',
    },
    practiceLink: '/practice',
  },
  {
    id: 'cx',
    category: 'register',
    topicKey: 'topic.cx',
    title: {
      es: 'CX - Registro Contador',
      en: 'CX - Counter Register',
    },
    paragraphs: {
      es: [
        'El registro CX funciona como contador en el 8086. Es el registro predeterminado para controlar bucles y operaciones repetitivas.',
        'CX se divide en CH (byte alto) y CL (byte bajo). CL se usa especificamente para contar desplazamientos en operaciones de rotacion y desplazamiento de bits.',
        'La instruccion LOOP decrementa automaticamente CX y salta si CX no es cero.',
      ],
      en: [
        'The CX register functions as a counter in the 8086. It is the default register for controlling loops and repetitive operations.',
        'CX is split into CH (high byte) and CL (low byte). CL is specifically used to count shifts in bit rotation and shift operations.',
        'The LOOP instruction automatically decrements CX and jumps if CX is not zero.',
      ],
    },
    codeExample: `MOV CX, 0003h   ; CX = 0003h (loop 3 times)
DEC CX           ; CX = 0002h`,
    codeExplanation: {
      es: 'Se inicializa CX con valor 3 como contador de bucle. DEC reduce CX en 1, quedando en 0002h.',
      en: 'CX is initialized with value 3 as a loop counter. DEC reduces CX by 1, leaving it at 0002h.',
    },
    practiceLink: '/practice',
  },
  {
    id: 'dx',
    category: 'register',
    topicKey: 'topic.dx',
    title: {
      es: 'DX - Registro de Datos',
      en: 'DX - Data Register',
    },
    paragraphs: {
      es: [
        'El registro DX es el registro de datos del 8086. Tiene un papel especial en operaciones de entrada/salida (I/O) y en aritmetica extendida.',
        'DX se divide en DH (byte alto) y DL (byte bajo). En multiplicaciones de 16 bits, DX almacena la parte alta del resultado junto con AX.',
        'En divisiones, DX contiene el residuo de la operacion. Tambien se usa para especificar el numero de puerto en instrucciones IN y OUT.',
      ],
      en: [
        'The DX register is the data register of the 8086. It has a special role in input/output (I/O) operations and extended arithmetic.',
        'DX is split into DH (high byte) and DL (low byte). In 16-bit multiplications, DX stores the high part of the result alongside AX.',
        'In divisions, DX contains the remainder of the operation. It is also used to specify the port number in IN and OUT instructions.',
      ],
    },
    codeExample: `MOV DX, 0007h   ; DX = 0007h
SUB DX, 0002h   ; DX = 0005h`,
    codeExplanation: {
      es: 'Se carga 0007h en DX. Luego SUB resta 0002h del valor actual, resultando en 0005h.',
      en: 'The value 0007h is loaded into DX. Then SUB subtracts 0002h from the current value, resulting in 0005h.',
    },
    practiceLink: '/practice',
  },
  {
    id: 'mov',
    category: 'instruction',
    topicKey: 'topic.mov',
    title: {
      es: 'MOV - Mover Datos',
      en: 'MOV - Move Data',
    },
    paragraphs: {
      es: [
        'MOV es la instruccion mas fundamental del 8086. Copia un valor desde un origen a un destino. El valor original no se modifica.',
        'Formato: MOV destino, origen. El destino puede ser un registro o posicion de memoria. El origen puede ser un registro, posicion de memoria o un valor inmediato.',
        'Restriccion importante: no se pueden mover datos directamente entre dos posiciones de memoria; al menos uno de los operandos debe ser un registro.',
      ],
      en: [
        'MOV is the most fundamental instruction of the 8086. It copies a value from a source to a destination. The original value is not modified.',
        'Format: MOV destination, source. The destination can be a register or memory location. The source can be a register, memory location, or an immediate value.',
        'Important restriction: data cannot be moved directly between two memory locations; at least one operand must be a register.',
      ],
    },
    codeExample: `MOV AX, 0005h   ; AX = 0005h
MOV BX, AX      ; BX = 0005h (copies AX into BX)`,
    codeExplanation: {
      es: 'La primera instruccion carga el valor inmediato 0005h en AX. La segunda copia el contenido de AX a BX. Ahora ambos registros contienen 0005h.',
      en: 'The first instruction loads the immediate value 0005h into AX. The second copies the contents of AX into BX. Now both registers contain 0005h.',
    },
    practiceLink: '/practice?instruction=mov',
  },
  {
    id: 'add',
    category: 'instruction',
    topicKey: 'topic.add',
    title: {
      es: 'ADD - Suma',
      en: 'ADD - Addition',
    },
    paragraphs: {
      es: [
        'ADD realiza una suma aritmetica entre dos operandos y almacena el resultado en el destino.',
        'Formato: ADD destino, origen. El valor del origen se suma al valor del destino, y el resultado se guarda en el destino.',
        'ADD modifica los flags del procesador: Carry Flag (CF), Zero Flag (ZF), Sign Flag (SF) y Overflow Flag (OF), entre otros.',
      ],
      en: [
        'ADD performs an arithmetic addition between two operands and stores the result in the destination.',
        'Format: ADD destination, source. The source value is added to the destination value, and the result is stored in the destination.',
        'ADD modifies processor flags: Carry Flag (CF), Zero Flag (ZF), Sign Flag (SF), and Overflow Flag (OF), among others.',
      ],
    },
    codeExample: `MOV AX, 0003h   ; AX = 0003h
ADD AX, 0005h   ; AX = 0003h + 0005h = 0008h`,
    codeExplanation: {
      es: 'Se carga 0003h en AX. ADD suma 0005h al contenido de AX. El resultado 0008h se almacena en AX.',
      en: 'The value 0003h is loaded into AX. ADD adds 0005h to the contents of AX. The result 0008h is stored in AX.',
    },
    practiceLink: '/practice?instruction=add',
  },
  {
    id: 'sub',
    category: 'instruction',
    topicKey: 'topic.sub',
    title: {
      es: 'SUB - Resta',
      en: 'SUB - Subtraction',
    },
    paragraphs: {
      es: [
        'SUB realiza una resta aritmetica. Resta el valor del origen al valor del destino y almacena el resultado en el destino.',
        'Formato: SUB destino, origen. El resultado es destino = destino - origen.',
        'Al igual que ADD, SUB modifica las flags del procesador. Si el resultado es negativo, se representa en complemento a dos.',
      ],
      en: [
        'SUB performs an arithmetic subtraction. It subtracts the source value from the destination value and stores the result in the destination.',
        'Format: SUB destination, source. The result is destination = destination - source.',
        'Like ADD, SUB modifies processor flags. If the result is negative, it is represented in two\'s complement.',
      ],
    },
    codeExample: `MOV AX, 000Ah   ; AX = 000Ah (10 decimal)
SUB AX, 0003h   ; AX = 000Ah - 0003h = 0007h`,
    codeExplanation: {
      es: 'Se carga 000Ah en AX. SUB resta 0003h del contenido de AX. El resultado 0007h se almacena en AX.',
      en: 'The value 000Ah is loaded into AX. SUB subtracts 0003h from the contents of AX. The result 0007h is stored in AX.',
    },
    practiceLink: '/practice?instruction=sub',
  },
  {
    id: 'inc',
    category: 'instruction',
    topicKey: 'topic.inc',
    title: {
      es: 'INC - Incremento',
      en: 'INC - Increment',
    },
    paragraphs: {
      es: [
        'INC incrementa en 1 el valor del operando. Es equivalente a ADD operando, 1 pero mas eficiente en tamano de codigo.',
        'Formato: INC destino. El operando puede ser un registro o una posicion de memoria.',
        'INC modifica los flags ZF, SF y OF, pero a diferencia de ADD, no modifica el Carry Flag (CF).',
      ],
      en: [
        'INC increments the operand value by 1. It is equivalent to ADD operand, 1 but more efficient in code size.',
        'Format: INC destination. The operand can be a register or a memory location.',
        'INC modifies the ZF, SF, and OF flags, but unlike ADD, it does not modify the Carry Flag (CF).',
      ],
    },
    codeExample: `MOV CX, 0004h   ; CX = 0004h
INC CX           ; CX = 0004h + 1 = 0005h`,
    codeExplanation: {
      es: 'Se carga 0004h en CX. INC suma 1 al contenido de CX, resultando en 0005h.',
      en: 'The value 0004h is loaded into CX. INC adds 1 to the contents of CX, resulting in 0005h.',
    },
    practiceLink: '/practice?instruction=inc',
  },
  {
    id: 'dec',
    category: 'instruction',
    topicKey: 'topic.dec',
    title: {
      es: 'DEC - Decremento',
      en: 'DEC - Decrement',
    },
    paragraphs: {
      es: [
        'DEC decrementa en 1 el valor del operando. Es equivalente a SUB operando, 1 pero mas eficiente en tamano de codigo.',
        'Formato: DEC destino. El operando puede ser un registro o una posicion de memoria.',
        'DEC modifica los flags ZF, SF y OF, pero no modifica el Carry Flag (CF). Se usa comunmente en bucles descendentes.',
      ],
      en: [
        'DEC decrements the operand value by 1. It is equivalent to SUB operand, 1 but more efficient in code size.',
        'Format: DEC destination. The operand can be a register or a memory location.',
        'DEC modifies the ZF, SF, and OF flags, but does not modify the Carry Flag (CF). It is commonly used in countdown loops.',
      ],
    },
    codeExample: `MOV AX, 0003h   ; AX = 0003h
DEC AX           ; AX = 0003h - 1 = 0002h`,
    codeExplanation: {
      es: 'Se carga 0003h en AX. DEC resta 1 del contenido de AX, resultando en 0002h.',
      en: 'The value 0003h is loaded into AX. DEC subtracts 1 from the contents of AX, resulting in 0002h.',
    },
    practiceLink: '/practice?instruction=dec',
  },
];
