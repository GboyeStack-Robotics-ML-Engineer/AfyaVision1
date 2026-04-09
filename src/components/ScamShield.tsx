import { useState, useRef, ChangeEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { ShieldAlert, Upload, Loader2, AlertTriangle, ShieldCheck, Info } from 'lucide-react';
import { geminiService } from '../services/gemini';
import { ScamResult } from '../types';
import { toast } from 'sonner';

export default function ScamShield() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScamResult | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        analyzeAudio(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeAudio = async (base64: string) => {
    setLoading(true);
    try {
      const base64Data = base64.split(',')[1];
      const data = await geminiService.detectScam(base64Data);
      setResult(data);
      toast.success('Security scan complete');
    } catch (error) {
      console.error(error);
      toast.error('Failed to analyze audio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="border-orange-100 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-orange-600" />
            Scam & Deepfake Shield
          </CardTitle>
          <CardDescription>
            Upload suspicious audio messages (WhatsApp, etc.) to verify authenticity.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div 
            className={`w-full p-12 rounded-2xl border-2 border-dashed transition-colors flex flex-col items-center justify-center gap-4 cursor-pointer ${
              fileName ? 'bg-orange-50 border-orange-200' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
            }`}
            onClick={() => !loading && fileInputRef.current?.click()}
          >
            {loading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="h-12 w-12 animate-spin text-orange-600" />
                <p className="text-sm font-medium text-orange-600">Analyzing voice patterns...</p>
              </div>
            ) : fileName ? (
              <div className="flex flex-col items-center gap-2">
                <ShieldAlert className="h-12 w-12 text-orange-500" />
                <p className="font-medium text-slate-900">{fileName}</p>
                <p className="text-xs text-slate-500">Click to change file</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-12 w-12 text-slate-400" />
                <p className="font-medium text-slate-600">Click to upload audio message</p>
                <p className="text-xs text-slate-400">Supports MP3, WAV, AAC</p>
              </div>
            )}
          </div>
          <input 
            type="file" 
            accept="audio/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileChange}
          />
        </CardContent>
      </Card>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className={`overflow-hidden border-2 ${result.isScam ? 'border-red-200' : 'border-green-200'}`}>
            <div className={`px-6 py-4 flex items-center justify-between ${result.isScam ? 'bg-red-50' : 'bg-green-50'}`}>
              <div className="flex items-center gap-3">
                {result.isScam ? (
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                ) : (
                  <ShieldCheck className="h-6 w-6 text-green-600" />
                )}
                <h3 className={`text-lg font-bold ${result.isScam ? 'text-red-900' : 'text-green-900'}`}>
                  {result.isScam ? '🚨 SCAM DETECTED' : '✅ AUTHENTIC MESSAGE'}
                </h3>
              </div>
              <Badge variant={result.isScam ? 'destructive' : 'secondary'} className="uppercase">
                {result.riskLevel} RISK
              </Badge>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Analysis Details
                </h4>
                <p className="text-slate-700 leading-relaxed text-sm">{result.reasoning}</p>
              </div>

              <div className={`p-4 rounded-xl border ${result.isScam ? 'bg-red-50/50 border-red-100' : 'bg-green-50/50 border-green-100'}`}>
                <h4 className={`text-sm font-bold mb-1 ${result.isScam ? 'text-red-900' : 'text-green-900'}`}>
                  Recommended Action
                </h4>
                <p className={`text-sm ${result.isScam ? 'text-red-800' : 'text-green-800'}`}>
                  {result.advice}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
