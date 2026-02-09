import Chat from "./components/Chat";

const App = () => {
  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#fafafa]">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[10%] h-[50%] w-[50%] rounded-full bg-brand-primary/10 blur-[120px] animate-pulse"></div>
        <div className="absolute -right-[10%] -bottom-[10%] h-[50%] w-[50%] rounded-full bg-brand-secondary/10 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute left-[20%] top-[40%] h-[30%] w-[30%] rounded-full bg-blue-400/5 blur-[100px]"></div>
      </div>

      {/* Main Chat Component */}
      <div className="relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        <Chat />
      </div>
    </div>
  );
};

export default App;

