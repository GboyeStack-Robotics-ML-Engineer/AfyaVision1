import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Stethoscope, Send, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { geminiService } from '../services/gemini';
import { SymptomResult } from '../types';
import { toast } from 'sonner';
import { db, collection, addDoc, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../FirebaseProvider';

export default function SymptomChecker() {
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SymptomResult | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim() || !user) return;
    setLoading(true);
    try {
      const data = await geminiService.checkSymptoms(input);
      setResult(data);
      
      // Save to Firestore
      try {
        await addDoc(collection(db, 'cases'), {
          timestamp: Date.now(),
          location: {
            lat: 6.5244 + (Math.random() - 0.5) * 0.1, // Mock location for demo
            lng: 3.3792 + (Math.random() - 0.5) * 0.1,
            village: 'Ikorodu'
          },
          symptoms: input,
          diagnosis: data.diagnosis,
          severity: data.severity,
          outbreakAlert: data.outbreakAlert,
          authorUid: user.uid
        });
        toast.success('Case logged successfully');
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'cases');
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to analyze symptoms');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="border-blue-100 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-blue-600" />
            Symptom Triage
          </CardTitle>
          <CardDescription>
            Enter symptoms observed (e.g., "Fever, rapid breathing, chest indrawing")
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input 
              placeholder="Describe symptoms..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
              disabled={loading}
              className="flex-1"
            />
            <Button onClick={handleAnalyze} disabled={loading || !input.trim()}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 mr-2" />}
              Analyze
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className={`border-l-4 ${result.outbreakAlert ? 'border-l-red-500' : 'border-l-green-500'}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Likely Diagnosis: {result.diagnosis}</CardTitle>
                <Badge variant={result.severity === 'CRITICAL' || result.severity === 'HIGH' ? 'destructive' : 'secondary'}>
                  {result.severity} SEVERITY
                </Badge>
              </div>
              <CardDescription>Confidence: {result.probability}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-slate-50 p-4 border">
                <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  Recommended Action
                </h4>
                <p className="text-slate-700">{result.action}</p>
              </div>

              {result.outbreakAlert && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Outbreak Alert Triggered</AlertTitle>
                  <AlertDescription>
                    This condition is contagious. District Health Officers have been notified.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
