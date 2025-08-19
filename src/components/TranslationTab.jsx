import React, { useEffect, useState } from "react";

import { fetchSupportedLanguages, translateText } from "./translateService";

const TranslationTab = () => {
  const [inputText, setInputText] = useState("");

  const [sourceLanguage, setSourceLanguage] = useState("auto");
  const [targetLanguage, setTargetLanguage] = useState("en");
  const [translatedText, setTranslatedText] = useState("");
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const languageOptions = [
    { value: "", label: "Select" },
    ...languages.map((curElem) => ({
      value: curElem.code,
      label: curElem.language,
    })),
  ];

  useEffect(() => {
    const getLanguages = async () => {
      setError("");
      try {
        const langs = await fetchSupportedLanguages();
        setLanguages(langs);
      } catch (err) {
        setError("Failed to load languages.");
      }
    };
    getLanguages();
  }, []);

  const handleTranslate = async () => {
    setError("");
    setTranslatedText("");
    setLoading(true);
    try {
      const res = await translateText({
        from: sourceLanguage,
        to: targetLanguage,
        text: inputText,
      });

      setTranslatedText(res.trans);
    } catch (err) {
      setError("Translation failed. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <h1 className="text-2xl font-bold flex items-center gap-2 text-indigo-600 mb-4">
        <i className="fas fa-language"></i> Language Translator
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Source Language
          </label>
          <select
            onChange={(e) => setSourceLanguage(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {languageOptions.map((curElem, index) => (
              <option key={index} value={curElem.value}>
                {curElem.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Target Language
          </label>
          <select
            onChange={(e) => setTargetLanguage(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {languageOptions.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label
          htmlFor="text-input"
          className="block text-sm font-medium text-gray-600 mb-1"
        >
          Enter Text
        </label>
        <textarea
          id="text-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type here..."
          className="w-full h-32 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
      </div>

      <div className="mb-6">
        {loading ? (
          <div className="text-center text-gray-500 italic">Translating...</div>
        ) : (
          <div className="p-4 border rounded-lg bg-gray-50 min-h-[80px]">
            {translatedText ? (
              <p className="text-gray-800">{translatedText}</p>
            ) : (
              <h3 className="text-gray-400">Translated Text</h3>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleTranslate}
        disabled={loading}
        className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 transition disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Translating..." : "Translate"}
      </button>
    </div>
  );
};

export default TranslationTab;
