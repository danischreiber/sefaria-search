import { useState } from 'react';
import { Zap, BookMarked } from 'lucide-react';
import SearchBar from './components/SearchBar';
import ResultCard from './components/ResultCard';
import { searchVerbRoot } from './services/sefariaApi';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await searchVerbRoot(query);
      setResults(response.hits);
    } catch (err) {
      setError('Failed to fetch results. Please try again.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl">
              <BookMarked className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Sefaria Search</h1>
          </div>
          <p className="text-lg text-slate-600">Search Hebrew texts from the Sefaria library</p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-8 text-red-700">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="flex items-center justify-center gap-3 py-12">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <span className="text-slate-600 ml-2">Searching...</span>
          </div>
        )}

        {hasSearched && !isLoading && results.length === 0 && !error && (
          <div className="text-center py-12">
            <Zap className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600">No results found for "{query}"</p>
          </div>
        )}

        {!hasSearched && !isLoading && (
          <div className="text-center py-12">
            <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
              <BookMarked className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-slate-600 text-lg">Start searching to explore Hebrew texts</p>
          </div>
        )}

        {results.length > 0 && !isLoading && (
          <div>
            <div className="mb-6 flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-900">Results</h2>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {results.length} found
              </span>
            </div>
            <div className="grid gap-4">
              {results.map((result, index) => (
                <ResultCard
                  key={index}
                  reference={result.ref}
                  text={result.text}
                  hebrewRef={result.he_ref || ''}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
