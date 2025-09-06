import React, { useState, useEffect } from 'react';
import { X, Check, Delete } from 'lucide-react';

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (value: number) => void;
  initialValue: number;
}

const CalculatorModal: React.FC<CalculatorModalProps> = ({ isOpen, onClose, onSave, initialValue }) => {
  const [display, setDisplay] = useState('0');
  const [operand, setOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [isNewEntry, setIsNewEntry] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setDisplay(String(initialValue));
      setIsNewEntry(true);
      setOperand(null);
      setOperator(null);
    }
  }, [isOpen, initialValue]);

  if (!isOpen) return null;

  const handleNumberClick = (num: string) => {
    if (isNewEntry) {
      setDisplay(num);
      setIsNewEntry(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimalClick = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setIsNewEntry(false);
    }
  };

  const handleOperatorClick = (op: string) => {
    if (operator && !isNewEntry) {
      calculate();
    } else {
      setOperand(parseFloat(display));
    }
    setOperator(op);
    setIsNewEntry(true);
  };
  
  const calculate = () => {
    if (operand === null || operator === null || isNewEntry) return;
    const currentVal = parseFloat(display);
    let result = 0;
    switch (operator) {
      case '+': result = operand + currentVal; break;
      case '-': result = operand - currentVal; break;
      case '*': result = operand * currentVal; break;
      case '/': result = currentVal !== 0 ? operand / currentVal : NaN; break;
      default: return;
    }
    const finalResult = isNaN(result) ? 'Error' : String(result);
    setDisplay(finalResult);
    setOperand(result);
    setIsNewEntry(true);
  };
  
  const handleEqualsClick = () => {
    if(operand !== null && operator !== null){
      calculate();
      setOperator(null);
    }
  };

  const handleClearAll = () => {
    setDisplay('0');
    setOperand(null);
    setOperator(null);
    setIsNewEntry(true);
  };

  const handleClearEntry = () => {
    setDisplay('0');
    setIsNewEntry(true);
  };

  const handleBackspace = () => {
    if (isNewEntry) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
    if (display.length === 1 && display !== '0') {
      // do nothing
    } else {
       setIsNewEntry(true);
    }
  };

  const handleToggleSign = () => {
    if (display !== '0') {
      setDisplay(String(parseFloat(display) * -1));
    }
  };
  
  const handleConfirm = () => {
    const value = parseFloat(display);
    if (!isNaN(value)) {
      onSave(value);
    }
  };

  const Button: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className }) => (
    <button onClick={onClick} className={`p-4 bg-gray-200 rounded-md text-2xl font-semibold hover:bg-gray-300 transition-colors focus:outline-none ${className}`}>
      {children}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-lg shadow-xl w-96 p-4 space-y-4">
        <div className="bg-gray-800 text-right p-4 rounded-md font-digital text-6xl text-green-400 break-all">
          {display}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {/* Row 1 */}
          <Button onClick={handleClearAll} className="bg-orange-500 text-white">C</Button>
          <Button onClick={handleClearEntry} className="bg-blue-500 text-white">CE</Button>
          <Button onClick={handleBackspace}><Delete className="mx-auto" /></Button>
          <Button onClick={() => handleOperatorClick('/')} className="bg-gray-400 text-white">/</Button>
          {/* Row 2 */}
          <Button onClick={() => handleNumberClick('7')}>7</Button>
          <Button onClick={() => handleNumberClick('8')}>8</Button>
          <Button onClick={() => handleNumberClick('9')}>9</Button>
          <Button onClick={() => handleOperatorClick('*')} className="bg-gray-400 text-white">x</Button>
          {/* Row 3 */}
          <Button onClick={() => handleNumberClick('4')}>4</Button>
          <Button onClick={() => handleNumberClick('5')}>5</Button>
          <Button onClick={() => handleNumberClick('6')}>6</Button>
          <Button onClick={() => handleOperatorClick('-')} className="bg-gray-400 text-white">-</Button>
          {/* Row 4 */}
          <Button onClick={() => handleNumberClick('1')}>1</Button>
          <Button onClick={() => handleNumberClick('2')}>2</Button>
          <Button onClick={() => handleNumberClick('3')}>3</Button>
          <Button onClick={() => handleOperatorClick('+')} className="bg-gray-400 text-white">+</Button>
          {/* Row 5 */}
          <Button onClick={handleToggleSign}>+/-</Button>
          <Button onClick={() => handleNumberClick('0')}>0</Button>
          <Button onClick={handleDecimalClick}>,</Button>
          <Button onClick={handleEqualsClick} className="bg-green-500 text-white">=</Button>
        </div>
         <div className="grid grid-cols-2 gap-2">
          <button onClick={handleConfirm} className="p-4 bg-green-600 text-white rounded-md flex items-center justify-center hover:bg-green-700">
            <Check size={32} />
          </button>
          <button onClick={onClose} className="p-4 bg-red-600 text-white rounded-md flex items-center justify-center hover:bg-red-700">
            <X size={32} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalculatorModal;
