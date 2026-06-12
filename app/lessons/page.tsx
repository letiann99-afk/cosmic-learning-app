import Link from 'next/link';
import { lessons } from '@/data/lessons';

export default function Page() {
  const list = Object.values(lessons);

  return (
    <div className="p-8 max-w-xl mx-auto space-y-4">
      <h1 className="text-3xl font-extrabold text-emerald-600">Lessons Catalog</h1>
      <p className="text-gray-500">Choose a structured lesson content page to review:</p>
      <ul className="space-y-3">
        {list.map((l: any) => (
          <li key={l.id} className="p-4 border border-gray-200 rounded-xl hover:border-emerald-300 transition-all shadow-sm">
            <Link href={`/lessons/${l.id}`} className="text-lg font-bold text-emerald-500 hover:underline">
              {l.title}
            </Link>
            {l.description && <div className="text-sm text-gray-500 mt-1">{l.description}</div>}
          </li>
        ))}
      </ul>
      <div className="pt-4">
        <Link href="/" className="text-sm font-semibold text-gray-400 hover:text-gray-600">
          ← Back to Main Menu
        </Link>
      </div>
    </div>
  );
}
