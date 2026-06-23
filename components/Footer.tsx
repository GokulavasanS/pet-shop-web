export function Footer() {
  return (
    <footer className="bg-white text-[#111827] py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-[#2F80ED] rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-full"></div>
            </div>
            <a href="#" className="font-serif text-2xl font-bold tracking-tight text-[#111827]">
              Paws & Tails<span className="text-[#2F80ED]">.</span>
            </a>
          </div>
          <p className="text-[#6B7280] text-sm max-w-sm">
            Premium, healthy, and vet-checked pets for loving families in Chennai.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center text-[#2F80ED] border border-blue-100 rounded text-sm">✓</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Vet Checked</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center text-[#2F80ED] border border-blue-100 rounded text-sm">✓</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Ethical Breeding</div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-[#6B7280]">
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[10px] font-bold text-[#111827] hover:bg-gray-50 transition-colors">IG</a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[10px] font-bold text-[#111827] hover:bg-gray-50 transition-colors">WA</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-100 text-center md:text-left flex flex-col md:flex-row justify-between text-xs text-[#6B7280]">
        <p>&copy; {new Date().getFullYear()} Paws & Tails Chennai. All rights reserved.</p>
        <div className="mt-4 md:mt-0 space-x-4">
          <a href="#" className="hover:text-[#111827]">Privacy Policy</a>
          <a href="#" className="hover:text-[#111827]">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
