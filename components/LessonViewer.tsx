import React from 'react';

export default function LessonViewer({ lesson }: { lesson: any }) {
  return (
    <div className="p-6 max-w-xl mx-auto border-4 border-dashed border-indigo-400 rounded-2xl bg-indigo-50 mt-8">
      <h2 className="text-2xl font-bold text-indigo-700 mb-2">📖 Content Viewer</h2>
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="text-xl font-extrabold text-gray-800">{lesson.title}</h3>
        <p className="text-gray-600 mt-2">{lesson.description}</p>
      </div>
    </div>
  );
}
