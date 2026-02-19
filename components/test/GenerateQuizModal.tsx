import React, { useState } from 'react';
import { Course, Chapter, GeneratedQuestion, LanguageMode, PaperType, DifficultyLevel } from '../../types';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { generateFullQuiz, generateAdvancedCbsPaper } from '../../services/geminiService';
import { Sparkles, FileText, CheckSquare, MessageSquare, Globe, BarChart, Layout, Hash } from 'lucide-react';

interface GenerateQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuizGenerated: (title: string, questions: GeneratedQuestion[], paperText?: string) => void;
  course: Course;
  chapter: Chapter;
}

const GenerateQuizModal: React.FC<GenerateQuizModalProps> = ({ isOpen, onClose, onQuizGenerated, course, chapter }) => {
  const [mode, setMode] = useState<'simple' | 'advanced'>('simple');
  
  // Simple Mode State
  const [numMCQ, setNumMCQ] = useState(2);
  const [numTF, setNumTF] = useState(1);
  const [numSubjective, setNumSubjective] = useState(1);

  // Advanced Mode State
  const [languageMode, setLanguageMode] = useState<LanguageMode>('English');
  const [paperType, setPaperType] = useState<PaperType>('Mixed');
  const [difficultyLevel, setDifficultyLevel] = useState<DifficultyLevel>('Medium');
  const [totalMarks, setTotalMarks] = useState(20);
  const [questionCount, setQuestionCount] = useState(10);

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setError(null);
    try {
      if (mode === 'simple') {
        const result = await generateFullQuiz(chapter, course, {
          numMCQ,
          numTF,
          numSubjective,
        });
        onQuizGenerated(result.title, result.questions);
      } else {
        const result = await generateAdvancedCbsPaper(
          course.subject,
          course.classLevel.toString(),
          chapter.title,
          {
            languageMode,
            paperType,
            difficultyLevel,
            totalMarks,
            questionCount
          }
        );
        onQuizGenerated(result.paperText.split('\n')[0] || "Advanced CBSE Paper", result.questions, result.paperText);
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const isFormValid = mode === 'simple' 
    ? (numMCQ >= 0 && numTF >= 0 && numSubjective >= 0 && (numMCQ + numTF + numSubjective > 0))
    : (totalMarks > 0 && questionCount > 0);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="AI Question Paper Generator">
      <div className="flex border-b mb-6">
        <button
          className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors ${mode === 'simple' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          onClick={() => setMode('simple')}
        >
          Simple Quiz
        </button>
        <button
          className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors ${mode === 'advanced' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          onClick={() => setMode('advanced')}
        >
          Advanced CBSE Paper
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {mode === 'simple' ? (
          <>
            <p className="text-sm text-gray-600">
              Specify the number of questions for each type. The AI will generate a quiz based on the materials in the chapter: <span className="font-semibold">{chapter.title}</span>.
            </p>
            
            <div className="space-y-4 rounded-lg border p-4 bg-gray-50/30">
                <div className="flex items-center justify-between">
                    <label htmlFor="mcq" className="flex items-center text-sm font-medium text-gray-700">
                        <CheckSquare size={16} className="mr-2 text-primary-600"/>
                        Multiple-Choice Questions
                    </label>
                    <input
                        type="number"
                        id="mcq"
                        value={numMCQ}
                        onChange={(e) => setNumMCQ(Math.max(0, parseInt(e.target.value, 10)))}
                        min="0"
                        className="w-20 p-2 border border-gray-300 rounded-md text-center"
                    />
                </div>
                 <div className="flex items-center justify-between">
                    <label htmlFor="tf" className="flex items-center text-sm font-medium text-gray-700">
                        <FileText size={16} className="mr-2 text-green-600"/>
                        True/False Questions
                    </label>
                    <input
                        type="number"
                        id="tf"
                        value={numTF}
                        onChange={(e) => setNumTF(Math.max(0, parseInt(e.target.value, 10)))}
                        min="0"
                        className="w-20 p-2 border border-gray-300 rounded-md text-center"
                    />
                </div>
                 <div className="flex items-center justify-between">
                    <label htmlFor="subjective" className="flex items-center text-sm font-medium text-gray-700">
                        <MessageSquare size={16} className="mr-2 text-purple-600"/>
                        Subjective Questions
                    </label>
                    <input
                        type="number"
                        id="subjective"
                        value={numSubjective}
                        onChange={(e) => setNumSubjective(Math.max(0, parseInt(e.target.value, 10)))}
                        min="0"
                        className="w-20 p-2 border border-gray-300 rounded-md text-center"
                    />
                </div>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Generate a professional, CBSE-standard question paper with detailed instructions and an answer key.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <Globe size={14} className="mr-1"/> Language
                </label>
                <select 
                  value={languageMode} 
                  onChange={(e) => setLanguageMode(e.target.value as LanguageMode)}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Bilingual">Bilingual</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <BarChart size={14} className="mr-1"/> Difficulty
                </label>
                <select 
                  value={difficultyLevel} 
                  onChange={(e) => setDifficultyLevel(e.target.value as DifficultyLevel)}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                  <option value="CBSE Board Level">CBSE Board Level</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <Layout size={14} className="mr-1"/> Paper Type
                </label>
                <select 
                  value={paperType} 
                  onChange={(e) => setPaperType(e.target.value as PaperType)}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="Mixed">Mixed</option>
                  <option value="CBSE Pattern Full Paper">CBSE Pattern Full Paper</option>
                  <option value="MCQ only">MCQ only</option>
                  <option value="Objective only">Objective only</option>
                  <option value="Subjective only">Subjective only</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <Hash size={14} className="mr-1"/> Marks
                  </label>
                  <input 
                    type="number" 
                    value={totalMarks} 
                    onChange={(e) => setTotalMarks(parseInt(e.target.value, 10))}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <FileText size={14} className="mr-1"/> Count
                  </label>
                  <input 
                    type="number" 
                    value={questionCount} 
                    onChange={(e) => setQuestionCount(parseInt(e.target.value, 10))}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</p>}

        <div className="pt-4 flex justify-end space-x-3">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isGenerating}>
            Cancel
          </Button>
          <Button type="submit" disabled={!isFormValid || isGenerating} loading={isGenerating}>
            <Sparkles size={16} className="mr-2"/>
            {isGenerating ? 'Generating...' : 'Generate Paper'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default GenerateQuizModal;
