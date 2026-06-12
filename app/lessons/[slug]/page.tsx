import React from 'react';
import LessonViewer from '@/components/LessonViewer';
import { lessons } from '@/data/lessons';

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = lessons[slug];

  if (!lesson) {
    return (
      <div className="p-8 text-center max-w-md mx-auto bg-red-50 border border-red-200 rounded-xl mt-10">
        <h1 className="text-2xl font-bold text-red-600">Lesson not found</h1>
        <p className="text-gray-500 mt-2">The requested curriculum entry does not exist.</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <LessonViewer lesson={lesson} />
    </div>
  );
}
