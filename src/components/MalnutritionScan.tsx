import { useState, useRef, ChangeEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Camera, Upload, Activity, AlertCircle } from 'lucide-react';
import { geminiService } from '../services/gemini';
import { MalnutritionResult } from '../types';
import { toast } from 'sonner';

export default function MalnutritionScan() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MalnutritionResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        analyzeImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (base64: string) => {
    setLoading(true);
    try {
      // Remove data:image/jpeg;base64, prefix
      const base64Data = base64.split(',')[1];
      const data = await geminiService.scanMalnutrition(base64Data);
      setResult(data);
      toast.success('Scan complete');
    } catch (error) {
      console.error(error);
      toast.error('Failed to scan image');
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    RED: 'bg-red-500 text-white',
    YELLOW: 'bg-yellow-500 text-white',
    GREEN: 'bg-green-500 text-white',
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="border-blue-100 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-600" />
            Malnutrition Scan (MUAC)
          </CardTitle>
          <CardDescription>
            Upload or take a photo of the child's upper arm to detect signs of wasting.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="relative w-full aspect-video rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
            {preview ? (
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-2 text-slate-400">
                <Camera className="h-12 w-12" />
                <p className="text-sm">No image selected</p>
              </div>
            )}
            {loading && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                  <p className="text-sm font-medium text-blue-600">Analyzing MUAC area...</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4 w-full">
            <Button 
              variant="outline" 
              className="flex-1 h-12"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Photo
            </Button>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <Button 
              className="flex-1 h-12 bg-blue-600 hover:bg-blue-700"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
            >
              <Camera className="h-4 w-4 mr-2" />
              Take Photo
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className={`border-t-8 ${result.status === 'RED' ? 'border-t-red-500' : result.status === 'YELLOW' ? 'border-t-yellow-500' : 'border-t-green-500'}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl flex items-center gap-2">
                  Status: 
                  <Badge className={`text-lg px-4 py-1 ${statusColors[result.status]}`}>
                    {result.status}
                  </Badge>
                </CardTitle>
                <div className="text-right">
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Confidence</p>
                  <p className="text-lg font-bold">{(result.confidence * 100).toFixed(0)}%</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border">
                <AlertCircle className={`h-6 w-6 shrink-0 ${result.status === 'RED' ? 'text-red-500' : 'text-blue-500'}`} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Clinical Advice</h4>
                  <p className="text-slate-700 leading-relaxed">{result.advice}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
