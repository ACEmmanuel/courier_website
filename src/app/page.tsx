import TrackingForm from '@/components/TrackingForm';

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-[0.02] rounded-full blur-3xl pointer-events-none" />
      
      <div className="z-10 w-full max-w-2xl flex flex-col items-center text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white/90">
          MoreLife <span className="font-semibold text-white">Logistics</span>
        </h1>
        <p className="text-base md:text-lg text-white/50 max-w-md font-light">
          Enter your tracking number below to view the real-time status of your shipment.
        </p>
        
        <div className="w-full mt-12 bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <TrackingForm />
        </div>
      </div>
      
      <footer className="absolute bottom-6 text-xs text-white/30 font-light tracking-widest uppercase">
        © {new Date().getFullYear()} MoreLife Tracking
      </footer>
    </main>
  );
}
