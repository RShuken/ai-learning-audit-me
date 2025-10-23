'use client';

export default function LoadingAnimation({ text = "Scout is thinking..." }: { text?: string }) {
  return (
    <div className="flex items-center space-x-2 text-gray-500">
      <div className="typing-indicator flex space-x-1">
        <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
      </div>
      <span className="text-sm">{text}</span>
    </div>
  );
}
