/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  ShieldAlert, 
  Stethoscope, 
  LayoutDashboard, 
  AlertTriangle,
  Menu,
  X,
  LogOut,
  LogIn
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import Dashboard from './components/Dashboard';
import SymptomChecker from './components/SymptomChecker';
import MalnutritionScan from './components/MalnutritionScan';
import ScamShield from './components/ScamShield';
import LandingPage from './components/LandingPage';
import { useAuth } from './FirebaseProvider';
import { ThemeToggle } from './components/ThemeToggle';

export default function App() {
  const { user, loading, login, logout } = useAuth();
  const [showApp, setShowApp] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'symptoms', label: 'Symptom Checker', icon: Stethoscope },
    { id: 'malnutrition', label: 'Malnutrition Scan', icon: Activity },
    { id: 'scam', label: 'Scam Shield', icon: ShieldAlert },
  ];

  if (!showApp) {
    return (
      <>
        <LandingPage onEnterApp={() => setShowApp(true)} />
        <ThemeToggle />
      </>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Activity className="h-12 w-12 text-blue-600 animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-md w-full shadow-2xl border-border">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-200 dark:shadow-none">
              <ShieldAlert className="h-10 w-10" />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold tracking-tight">AfyaVision</CardTitle>
              <CardDescription className="text-base">
                Community Health Shield for Volunteers
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-center text-muted-foreground text-sm leading-relaxed">
              Empowering frontline health workers with AI-driven diagnostics and outbreak detection.
            </p>
            <Button onClick={login} className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100 dark:shadow-none text-white">
              <LogIn className="mr-2 h-5 w-5" />
              Sign in with Google
            </Button>
            <Button variant="ghost" onClick={() => setShowApp(false)} className="w-full text-muted-foreground">
              Back to Home
            </Button>
            <div className="text-center text-xs text-muted-foreground">
              Authorized personnel only. Access is logged.
            </div>
          </CardContent>
        </Card>
        <ThemeToggle />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">AfyaVision</h1>
              <p className="text-xs font-medium text-muted-foreground">Community Health Shield</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === item.id 
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' 
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
            <div className="ml-4 pl-4 border-l flex items-center gap-3">
              <div className="text-right hidden lg:block">
                <p className="text-xs font-bold">{user.displayName}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Volunteer</p>
              </div>
              <button 
                onClick={logout}
                className="rounded-full p-2 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden rounded-lg p-2 hover:bg-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-40 border-b bg-background p-4 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    activeTab === item.id 
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' 
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </button>
              ))}
              <div className="mt-4 pt-4 border-t flex items-center justify-between px-4">
                <div>
                  <p className="text-sm font-bold">{user.displayName}</p>
                  <p className="text-xs text-muted-foreground">Volunteer</p>
                </div>
                <Button variant="ghost" size="icon" onClick={logout} className="text-destructive">
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex-1 flex flex-col max-w-[1600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col"
          >
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'symptoms' && <SymptomChecker />}
            {activeTab === 'malnutrition' && <MalnutritionScan />}
            {activeTab === 'scam' && <ScamShield />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Toaster position="top-right" />
      <ThemeToggle />
    </div>
  );
}
