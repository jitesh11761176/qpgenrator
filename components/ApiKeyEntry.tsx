import React, { useState } from 'react';
import { Key, ShieldCheck, Sparkles, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import Button from './common/Button';
import Card from './common/Card';
import { validateApiKey } from '../services/geminiService';

interface ApiKeyEntryProps {
    onKeySubmit: (key: string) => void;
}

const ApiKeyEntry: React.FC<ApiKeyEntryProps> = ({ onKeySubmit }) => {
    const [key, setKey] = useState('');
    const [isValidating, setIsValidating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!key.trim()) {
            setError('Please enter your Gemini API Key.');
            return;
        }

        setIsValidating(true);
        setError(null);

        try {
            const isValid = await validateApiKey(key);
            if (isValid) {
                onKeySubmit(key);
            } else {
                setError('Invalid API Key. Please check and try again.');
            }
        } catch (err) {
            setError('An error occurred during validation. Please try again.');
        } finally {
            setIsValidating(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center p-3 bg-primary-100 rounded-2xl mb-4">
                        <Sparkles className="text-primary-600" size={40} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                        CBSE Paper Generator
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Securely enter your Gemini API Key to begin
                    </p>
                </div>

                <Card className="p-8 border-slate-200 shadow-xl bg-white">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="api-key" className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                                Gemini API Key
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Key className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="password"
                                    id="api-key"
                                    value={key}
                                    onChange={(e) => setKey(e.target.value)}
                                    placeholder="Enter your API key here..."
                                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                                    required
                                />
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium flex items-center">
                                <ShieldCheck size={12} className="mr-1 text-green-500" />
                                Your key is stored locally in your browser and never sent to our servers.
                            </p>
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
                            disabled={isValidating}
                        >
                            {isValidating ? (
                                <>
                                    <RefreshCw size={20} className="animate-spin" />
                                    <span>Validating...</span>
                                </>
                            ) : (
                                <>
                                    <span>Get Started</span>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">How to get a key?</h4>
                        <ol className="text-xs text-slate-500 space-y-2 list-decimal pl-4">
                            <li>Go to <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-bold">Google AI Studio</a></li>
                            <li>Click on "Create API key"</li>
                            <li>Copy the key and paste it above</li>
                        </ol>
                    </div>
                </Card>

                <p className="text-center text-slate-400 text-xs font-medium">
                    &copy; {new Date().getFullYear()} CBSE Question Paper Generator. Professional Edition.
                </p>
            </div>
        </div>
    );
};

export default ApiKeyEntry;
