import React, { useState, useRef } from 'react';
import { Sparkles, Globe, BarChart, Layout, Hash, FileText, Download, Printer, Copy, Check, AlertCircle, RefreshCw, LogOut, FileJson, FileType } from 'lucide-react';
import { LanguageMode, PaperType, DifficultyLevel, CbsPaperConfig } from '../types';
import { generateAdvancedCbsPaper } from '../services/geminiService';
import Button from './common/Button';
import Card from './common/Card';
import LoadingSpinner from './common/LoadingSpinner';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

interface QuestionPaperGeneratorProps {
    apiKey: string;
    onLogout: () => void;
}

const QuestionPaperGenerator: React.FC<QuestionPaperGeneratorProps> = ({ apiKey, onLogout }) => {
    const [subject, setSubject] = useState('');
    const [classLevel, setClassLevel] = useState('Class 10');
    const [chapter, setChapter] = useState('');
    const [languageMode, setLanguageMode] = useState<LanguageMode>('English');
    const [paperType, setPaperType] = useState<PaperType>('Mixed');
    const [difficultyLevel, setDifficultyLevel] = useState<DifficultyLevel>('Medium');
    const [totalMarks, setTotalMarks] = useState(20);
    const [questionCount, setQuestionCount] = useState(10);

    const [isGenerating, setIsGenerating] = useState(false);
    const [paperText, setPaperText] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const paperRef = useRef<HTMLDivElement>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!subject || !classLevel || !chapter) {
            setError('Please fill in Subject, Class, and Chapter/Topic.');
            return;
        }

        setIsGenerating(true);
        setError(null);
        setPaperText(null);

        try {
            const config: CbsPaperConfig = {
                languageMode,
                paperType,
                difficultyLevel,
                totalMarks,
                questionCount
            };
            const result = await generateAdvancedCbsPaper(subject, classLevel, chapter, config, apiKey);
            setPaperText(result.paperText);
        } catch (err) {
            console.error(err);
            setError('Failed to generate question paper. Please check your API key or try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = () => {
        if (paperText) {
            navigator.clipboard.writeText(paperText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const exportToPDF = async () => {
        if (!paperRef.current) return;
        const canvas = await html2canvas(paperRef.current, {
            scale: 2,
            useCORS: true,
            logging: false
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${subject}_${classLevel}_Paper.pdf`);
    };

    const exportToWord = () => {
        if (!paperText) return;
        const blob = new Blob([paperText], { type: 'application/msword' });
        saveAs(blob, `${subject}_${classLevel}_Paper.doc`);
    };

    const subjects = ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Social Science', 'History', 'Geography', 'Economics', 'Political Science', 'Computer Science'];
    const classes = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        <div className="p-3 bg-primary-100 rounded-xl">
                            <Sparkles className="text-primary-600" size={28} />
                        </div>
                        <div className="text-left">
                            <h1 className="text-2xl font-extrabold text-slate-900">CBSE Paper Generator</h1>
                            <p className="text-sm text-slate-500 font-medium">Professional Academic Assessment Tool</p>
                        </div>
                    </div>
                    <button 
                        onClick={onLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all font-semibold border border-slate-200"
                    >
                        <LogOut size={18} />
                        <span>Change API Key</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Controls */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card className="p-6 border-slate-200 shadow-sm sticky top-8">
                            <form onSubmit={handleGenerate} className="space-y-5">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Subject</label>
                                        <select 
                                            value={subject} 
                                            onChange={(e) => setSubject(e.target.value)}
                                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all font-medium"
                                            required
                                        >
                                            <option value="">Select Subject</option>
                                            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Class</label>
                                        <select 
                                            value={classLevel} 
                                            onChange={(e) => setClassLevel(e.target.value)}
                                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all font-medium"
                                            required
                                        >
                                            {classes.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Chapter / Topic</label>
                                        <textarea 
                                            value={chapter} 
                                            onChange={(e) => setChapter(e.target.value)}
                                            placeholder="e.g. Light Reflection and Refraction"
                                            rows={2}
                                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all resize-none font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                <hr className="border-slate-100" />

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <Globe size={12} className="mr-1"/> Language
                                        </label>
                                        <select 
                                            value={languageMode} 
                                            onChange={(e) => setLanguageMode(e.target.value as LanguageMode)}
                                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm font-bold text-slate-700"
                                        >
                                            <option value="English">English</option>
                                            <option value="Hindi">Hindi</option>
                                            <option value="Bilingual">Bilingual</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <BarChart size={12} className="mr-1"/> Difficulty
                                        </label>
                                        <select 
                                            value={difficultyLevel} 
                                            onChange={(e) => setDifficultyLevel(e.target.value as DifficultyLevel)}
                                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm font-bold text-slate-700"
                                        >
                                            <option value="Easy">Easy</option>
                                            <option value="Medium">Medium</option>
                                            <option value="Hard">Hard</option>
                                            <option value="CBSE Board Level">Board Level</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        <Layout size={12} className="mr-1"/> Paper Type
                                    </label>
                                    <select 
                                        value={paperType} 
                                        onChange={(e) => setPaperType(e.target.value as PaperType)}
                                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm font-bold text-slate-700"
                                    >
                                        <option value="Mixed">Mixed Questions</option>
                                        <option value="CBSE Pattern Full Paper">CBSE Pattern Full Paper</option>
                                        <option value="MCQ only">MCQ only</option>
                                        <option value="Objective only">Objective only</option>
                                        <option value="Subjective only">Subjective only</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <Hash size={12} className="mr-1"/> Total Marks
                                        </label>
                                        <input 
                                            type="number" 
                                            value={totalMarks} 
                                            onChange={(e) => setTotalMarks(parseInt(e.target.value, 10))}
                                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm font-bold text-slate-700"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <FileText size={12} className="mr-1"/> Q. Count
                                        </label>
                                        <input 
                                            type="number" 
                                            value={questionCount} 
                                            onChange={(e) => setQuestionCount(parseInt(e.target.value, 10))}
                                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm font-bold text-slate-700"
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start space-x-2">
                                        <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                                        <p className="text-xs text-red-600 font-medium">{error}</p>
                                    </div>
                                )}

                                <Button 
                                    type="submit" 
                                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-200 transition-all flex items-center justify-center space-x-2"
                                    disabled={isGenerating}
                                >
                                    {isGenerating ? (
                                        <>
                                            <RefreshCw size={20} className="animate-spin" />
                                            <span>Generating...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles size={20} />
                                            <span>Generate Paper</span>
                                        </>
                                    )}
                                </Button>
                            </form>
                        </Card>
                    </div>

                    {/* Output */}
                    <div className="lg:col-span-8">
                        {isGenerating ? (
                            <div className="h-[700px] flex flex-col items-center justify-center space-y-4 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                                <LoadingSpinner size="lg" label="Generating High-Quality Paper..." />
                                <div className="text-center">
                                    <p className="text-slate-900 font-bold text-lg">Applying CBSE Standards...</p>
                                    <p className="text-slate-500 text-sm">This may take up to 30 seconds</p>
                                </div>
                            </div>
                        ) : paperText ? (
                            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex flex-wrap justify-between items-center gap-4 px-2">
                                    <h2 className="text-lg font-bold text-slate-800 flex items-center">
                                        <FileText size={20} className="mr-2 text-primary-600" />
                                        Assessment Preview
                                    </h2>
                                    <div className="flex flex-wrap gap-2">
                                        <button 
                                            onClick={handleCopy}
                                            className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all flex items-center space-x-1 text-xs font-bold border border-slate-200 bg-white"
                                            title="Copy to clipboard"
                                        >
                                            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                                            <span>{copied ? 'Copied!' : 'Copy'}</span>
                                        </button>
                                        <button 
                                            onClick={exportToPDF}
                                            className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all flex items-center space-x-1 text-xs font-bold border border-slate-200 bg-white"
                                            title="Download PDF"
                                        >
                                            <FileType size={16} />
                                            <span>PDF</span>
                                        </button>
                                        <button 
                                            onClick={exportToWord}
                                            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all flex items-center space-x-1 text-xs font-bold border border-slate-200 bg-white"
                                            title="Download Word"
                                        >
                                            <FileJson size={16} />
                                            <span>Word</span>
                                        </button>
                                        <button 
                                            onClick={handlePrint}
                                            className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all flex items-center space-x-1 text-xs font-bold border border-slate-200 bg-white"
                                            title="Print paper"
                                        >
                                            <Printer size={16} />
                                            <span>Print</span>
                                        </button>
                                    </div>
                                </div>
                                <div 
                                    ref={paperRef}
                                    className="bg-white p-8 sm:p-16 rounded-2xl shadow-xl border border-slate-200 min-h-[800px] font-serif text-slate-900 print:shadow-none print:border-none print:p-0"
                                >
                                    <div className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
                                        {paperText}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="h-[700px] flex flex-col items-center justify-center space-y-6 bg-white rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center">
                                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
                                    <FileText size={48} className="text-slate-300" />
                                </div>
                                <div className="max-w-md">
                                    <h3 className="text-slate-900 font-bold text-2xl mb-2">Ready to Generate</h3>
                                    <p className="text-slate-500">
                                        Configure your paper settings on the left. Our AI will craft a balanced assessment based on latest CBSE guidelines.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <footer className="pt-12 pb-8 text-center border-t border-slate-200">
                    <p className="text-slate-400 text-sm font-semibold">
                        &copy; {new Date().getFullYear()} CBSE Question Paper Generator. All rights reserved.
                    </p>
                </footer>
            </div>

            {/* Print Styles */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    body { background: white !important; }
                    .min-h-screen { padding: 0 !important; }
                    .max-w-6xl { max-width: 100% !important; margin: 0 !important; }
                    header, footer, .lg\\:col-span-4, .flex.justify-between, .inline-flex, h1, p.text-lg, .flex.flex-wrap.justify-between, button, .md\\:mb-0 { display: none !important; }
                    .lg\\:col-span-8 { width: 100% !important; margin: 0 !important; }
                    .bg-white { box-shadow: none !important; border: none !important; padding: 0 !important; }
                    .whitespace-pre-wrap { font-size: 12pt !important; line-height: 1.6 !important; color: black !important; }
                    .p-8, .sm\\:p-16 { padding: 0 !important; }
                }
            `}} />
        </div>
    );
};

export default QuestionPaperGenerator;
