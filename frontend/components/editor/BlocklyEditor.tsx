'use client';

import { useEffect, useRef, useState } from 'react';

interface BlocklyEditorProps {
  projectId: string;
  code?: string;
  onCodeChange: (code: string) => void;
  onRun: () => void;
  output?: string;
}

export const BlocklyEditor: React.FC<BlocklyEditorProps> = ({
  projectId,
  code = '',
  onCodeChange,
  onRun,
  output = '',
}) => {
  const blocklyDivRef = useRef<HTMLDivElement>(null);
  const [workspace, setWorkspace] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadBlockly = async () => {
      try {
        setIsLoading(true);

        // Initialize Blockly (simplified for demo)
        // In production, would use actual Blockly library
        const mockBlockly = {
          init: (element: HTMLElement) => {
            element.innerHTML = `
              <div style="height: 100%; display: flex; flex-direction: column;">
                <div style="padding: 10px; background: #f0f0f0; border-bottom: 1px solid #ddd;">
                  <button onclick="alert('Block menu would appear here')" style="padding: 8px 12px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">
                    📦 Add Block
                  </button>
                  <span style="margin-left: 10px; color: #666;">Blockly visual programming</span>
                </div>
                <div style="flex: 1; background: white; display: flex; align-items: center; justify-content: center; color: #999;">
                  <div style="text-align: center;">
                    <p style="font-size: 48px; margin: 0;">🧩</p>
                    <p style="margin: 10px 0;">Blockly Editor</p>
                    <p style="font-size: 12px; color: #bbb;">Drag and drop blocks to code</p>
                  </div>
                </div>
              </div>
            `;
          },
          getCode: () => code,
          setCode: (newCode: string) => onCodeChange(newCode),
        };

        if (blocklyDivRef.current) {
          mockBlockly.init(blocklyDivRef.current);
        }

        setWorkspace(mockBlockly);
        setIsLoading(false);
      } catch (err) {
        console.error('Failed to load Blockly:', err);
        setIsLoading(false);
      }
    };

    loadBlockly();
  }, [code, onCodeChange]);

  return (
    <div className="space-y-4">
      {/* Editor Area */}
      <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-white" style={{ height: '500px' }}>
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="animate-spin">
              <div className="h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
            </div>
          </div>
        ) : (
          <div ref={blocklyDivRef} style={{ height: '100%' }} />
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
            if (workspace) {
              const xmlCode = workspace.getCode?.() || '';
              const blob = new Blob([xmlCode], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `project-${projectId}.xml`;
              a.click();
            }
          }}
          className="bg-primary-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-600 transition"
        >
          💾 Download
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
          <div className="font-bold mb-2">Output:</div>
          <pre>{output}</pre>
        </div>
      )}

      {/* Code Preview */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h3 className="font-bold mb-2">Generated Code:</h3>
        <pre className="bg-white p-3 rounded border border-gray-300 text-sm overflow-auto" style={{ maxHeight: '200px' }}>
          {code || '// Your code will appear here'}
        </pre>
      </div>
    </div>
  );
};

export default BlocklyEditor;
