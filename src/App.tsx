import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { ResumeBuilder } from "./components/ResumeBuilder";
import { ResumeDashboard } from "./components/ResumeDashboard";
import { useState } from "react";

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'builder'>('dashboard');
  const [editingResumeId, setEditingResumeId] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm h-16 flex justify-between items-center border-b shadow-sm px-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold text-primary">Resume Builder</h2>
          <Authenticated>
            <nav className="flex gap-4">
              <button
                onClick={() => {
                  setCurrentView('dashboard');
                  setEditingResumeId(null);
                }}
                className={`px-3 py-1 rounded ${
                  currentView === 'dashboard' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                My Resumes
              </button>
              <button
                onClick={() => {
                  setCurrentView('builder');
                  setEditingResumeId(null);
                }}
                className={`px-3 py-1 rounded ${
                  currentView === 'builder' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Create New
              </button>
            </nav>
          </Authenticated>
        </div>
        <SignOutButton />
      </header>
      <main className="flex-1 p-4">
        <Content 
          currentView={currentView}
          setCurrentView={setCurrentView}
          editingResumeId={editingResumeId}
          setEditingResumeId={setEditingResumeId}
        />
      </main>
      <Toaster />
    </div>
  );
}

function Content({ 
  currentView, 
  setCurrentView, 
  editingResumeId, 
  setEditingResumeId 
}: {
  currentView: 'dashboard' | 'builder';
  setCurrentView: (view: 'dashboard' | 'builder') => void;
  editingResumeId: string | null;
  setEditingResumeId: (id: string | null) => void;
}) {
  const loggedInUser = useQuery(api.auth.loggedInUser);

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <Authenticated>
        {currentView === 'dashboard' ? (
          <ResumeDashboard 
            onCreateNew={() => setCurrentView('builder')}
            onEditResume={(id) => {
              setEditingResumeId(id);
              setCurrentView('builder');
            }}
          />
        ) : (
          <ResumeBuilder 
            resumeId={editingResumeId}
            onSave={() => setCurrentView('dashboard')}
            onCancel={() => setCurrentView('dashboard')}
          />
        )}
      </Authenticated>
      
      <Unauthenticated>
        <div className="max-w-md mx-auto mt-20">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-4">Resume Builder</h1>
            <p className="text-xl text-secondary">Create professional resumes in minutes</p>
          </div>
          <SignInForm />
        </div>
      </Unauthenticated>
    </div>
  );
}
