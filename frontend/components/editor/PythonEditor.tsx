'use client';

import { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';

interface PythonEditorProps {
  code?: string;
  onCodeChange: (code: string) => void;
  onRun: () => void;
  output?: string;
}

export const PythonEditor: React.FC<PythonEditorProps> = ({
  code = `# Welcome to Python!\n# Try this:\nprint("Hello, World!")`,
  onCodeChange,
  onRun,
  output = '',
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-4">
      {/* Editor */}
      <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-white">
        {mounted ? (
          <Editor
            height="400px"
            language="python"
            theme="vs-light"
            value={code}
            onChange={(value) => onCodeChange(value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        ) : (
          <div className="h-96 flex items-center justify-center bg-gray-50">
            <div className="animate-spin">
              <div className="h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        <button
          onClick={onRun}
          className="bg-success text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600 transition flex items-center gap-2"
        >
          ▶️ Run Code
        </button>
        <button
          onClick={() => {
            const blob = new Blob([code], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'script.py';
            a.click();
          }}
          className="bg-primary-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-600 transition"
        >
          💾 Download
        </button>
        <button
          onClick={() => onCodeChange(`# Welcome to Python!\n# Try this:\nprint("Hello, World!")`)}
          className="bg-gray-400 text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-500 transition"
        >
          🔄 Reset
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
          <div className="font-bold mb-2">Output:</div>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-bold mb-2">💡 Python Tips:</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Use <code className="bg-white px-1 rounded">print()</code> to display output</li>
          <li>• Use <code className="bg-white px-1 rounded">input()</code> to get user input</li>
          <li>• Variables: <code className="bg-white px-1 rounded">name = "Alice"</code></li>
          <li>• Loops: <code className="bg-white px-1 rounded">for i in range(10):</code></li>
          <li>• Conditions: <code className="bg-white px-1 rounded">if x > 5:</code></li>
        </ul>
      </div>
    </div>
  );
};

export default PythonEditor;
