import { BookOpen } from 'lucide-react';

interface ResultCardProps {
  reference: string;
  text: string;
  hebrewRef: string;
}

export default function ResultCard({ reference, text, hebrewRef }: ResultCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <BookOpen size={20} className="text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{reference}</h3>
          <p className="text-sm text-gray-600" dir="rtl">{hebrewRef}</p>
        </div>
      </div>
      <p
        className="text-lg leading-relaxed text-gray-800"
        dir="rtl"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </div>
  );
}
