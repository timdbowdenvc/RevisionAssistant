import ChatInterface from '@/components/ChatInterface';
import AdminUpload from '@/components/AdminUpload';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-violet-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="z-10 w-full max-w-6xl flex flex-col gap-12">
        <header className="text-center space-y-4">
          <h1 className="text-6xl font-extrabold tracking-tight">
            <span className="text-white">Revision</span>
            <span className="text-gradient">Assistant</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            Your AI-powered study companion for UK exams. Upload papers, ask questions, and visualize concepts.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Sidebar / Admin Panel */}
          <div className="lg:col-span-1 space-y-8">
            <AdminUpload />

            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="font-bold text-lg mb-4 text-white">Quick Stats</h3>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex justify-between">
                  <span>Documents Indexed</span>
                  <span className="text-white font-mono">12</span>
                </div>
                <div className="flex justify-between">
                  <span>Questions Answered</span>
                  <span className="text-white font-mono">1,248</span>
                </div>
                <div className="flex justify-between">
                  <span>Diagrams Generated</span>
                  <span className="text-white font-mono">85</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-2">
            <ChatInterface />
          </div>
        </div>
      </div>
    </main>
  );
}
