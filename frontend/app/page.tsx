"use client";

import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"text" | "file">("text");
  const [textInput, setTextInput] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const filename = file.name.toLowerCase();
    if (!filename.endsWith(".pdf") && !filename.endsWith(".txt")) {
      setError("Please upload a PDF or text file");
      return;
    }

    try {
      setError("");
      setFileName(file.name);

      // Send file to backend for text extraction
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Error uploading file");
        return;
      }

      // Fill the text input with extracted text
      setTextInput(data.text);
      setFileContent(data.text);
      // Switch to text tab to show the extracted content
      setActiveTab("text");
    } catch (err) {
      setError("Error uploading file. Make sure Flask backend is running.");
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter a query");
      return;
    }

    const content = textInput || fileContent;
    if (!content.trim()) {
      setError("Please provide text input or upload a file");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const flaskUrl = `http://127.0.0.1:5000/helloWorld/${encodeURIComponent(
        content
      )}/${encodeURIComponent(query)}`;

      const response = await fetch(flaskUrl, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.statusText}`);
      }

      const data = await response.json();

      let sentences: string[] = [];

      if (Array.isArray(data)) {
        sentences = data
          .slice(0, 3)
          .map((item: string | { sentence?: string; text?: string }) => {
            if (typeof item === "string") {
              return item;
            } else if (item && typeof item === "object" && item.sentence) {
              return item.sentence;
            } else if (item && typeof item === "object" && item.text) {
              return item.text;
            } else {
              return JSON.stringify(item);
            }
          })
          .filter((s: string) => s && s.length > 0);
      } else if (data.results && Array.isArray(data.results)) {
        sentences = data.results.slice(0, 3);
      }

      setResults(sentences);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred. Make sure Flask backend is running on http://127.0.0.1:5000/"
      );
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setTextInput("");
    setFileContent("");
    setFileName("");
    setQuery("");
    setResults([]);
    setError("");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold mb-3">
            Semantic Search
          </h1>
          <p className="text-lg text-indigo-100">
            Upload a document or enter text, then search for similar sentences
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center p-6 min-h-[calc(100vh-200px)]">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Input Section */}
            <div>
              {/* Tabs */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setActiveTab("text")}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "text"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span>📄</span> Text Input
                </button>
                <button
                  onClick={() => setActiveTab("file")}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "file"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span>⬆️</span> File Upload
                </button>
              </div>

              {/* Content */}
              <div className="space-y-6">
                {/* Text Input Tab */}
                {activeTab === "text" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Enter Text
                      </label>
                      <textarea
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                        placeholder="Paste your text here..."
                        className="w-full h-48 px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-0 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* File Upload Tab */}
                {activeTab === "file" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Choose File
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-indigo-500 transition-colors cursor-pointer h-48 flex items-center justify-center">
                        <input
                          type="file"
                          accept=".pdf,.txt"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-input"
                        />
                        <label htmlFor="file-input" className="cursor-pointer">
                          <div className="text-4xl mb-2">📁</div>
                          <p className="text-gray-600 font-medium">
                            {fileName
                              ? `${fileName}`
                              : "Click to upload or drag and drop"}
                          </p>
                          <p className="text-sm text-gray-400 mt-1">
                            {fileName ? "File loaded" : "PDF or TXT files"}
                          </p>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Search Query */}
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-gray-700">
                    Search Query
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                      placeholder="What are you looking for?"
                      className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-0"
                    />
                    <span className="absolute left-4 top-3.5 text-xl">🔍</span>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <p className="text-red-700 font-medium text-sm">{error}</p>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleSearch}
                    disabled={loading}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Searching...
                      </>
                    ) : (
                      <>
                        <span>🔎</span> Search
                      </>
                    )}
                  </button>
                  <button
                    onClick={clearAll}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-8 rounded-xl transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side - Results Section */}
            <div className="lg:border-l-2 lg:border-gray-200 lg:pl-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Results
              </h2>

              {/* Loading State */}
              {loading && (
                <div className="flex flex-col items-center justify-center py-12">
                  <svg
                    className="animate-spin h-10 w-10 text-indigo-600 mb-3"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <p className="text-gray-600 font-medium">
                    Processing your search...
                  </p>
                </div>
              )}

              {/* Results Display */}
              {!loading && results.length > 0 && (
                <div className="space-y-4">
                  {results.map((result: string, index: number) => (
                    <div
                      key={index}
                      className="bg-gray-50 border-l-4 border-indigo-500 p-5 rounded-lg hover:shadow-md transition-shadow hover:bg-gray-100"
                    >
                      <div className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                          {index + 1}
                        </span>
                        <p className="text-gray-700 text-sm leading-relaxed break-words">
                          {String(result)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Empty State */}
              {!loading && results.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="text-5xl mb-4 opacity-20">🔍</div>
                  <p className="text-gray-500 font-medium">No results yet</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Enter text and search to see results here
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
