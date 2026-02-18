"use client";
import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import QrSticker from '@/components/QrSticker';
import { Loader2, Download, QrCode, ArrowLeft, AlertCircle } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [showSticker, setShowSticker] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Validation: Sirf numbers allow karein aur max 10 digits
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Non-digits hatao
    if (value.length <= 10) {
      setInputValue(value);
    }
  };

  const handleGenerate = () => {
    // 1. Validation Logic
    if (!/^\d{10}$/.test(inputValue)) {
      toast.error("Invalid Phone Number", {
        style: { borderRadius: '12px' },
      });
      return;
    }

    // 2. Generation Process
    setIsGenerating(true);

    // Ek realistic delay (800ms) jo "Processing" wali feel de
    setTimeout(() => {
      setIsGenerating(false);
      setShowSticker(true);

      // 3. Success Message
      toast.success("Sticker Generated!", {
        icon: '✨',
        duration: 4000,
      });
    }, 800);
  };

  const downloadSticker = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 4, cacheBust: true });
      const link = document.createElement('a');
      link.download = `QR-Sticker-${inputValue}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Your QR sticker is now saved in your gallery.");
    } catch (err) {
      toast.error("Download fail ho gaya!");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-10 px-4 font-sans selection:bg-red-200">
      <Toaster position="top-center" />

      <AnimatePresence mode="wait">
        {!showSticker ? (
          <motion.div
            key="input-form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-10">
              <div className="bg-white w-16 h-16 rounded-3xl flex items-center justify-center shadow-lg mx-auto mb-4 border border-red-50">
                <QrCode className="text-[#c1121f]" size={32} />
              </div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">QR Generator Pro</h1>
              <p className="text-slate-500 font-medium">YourCoder.in Production Tool</p>
            </div>

            <div className="bg-white p-8 rounded-[40px] shadow-2xl shadow-slate-200 border-4 border-white">
              <label className="block text-slate-400 text-[10px] font-black uppercase tracking-[3px] mb-4 ml-2">
                Mobile Number Validation
              </label>

              <div className="relative mb-6">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold border-r pr-3">+91</span>
                <input
                  type="text" // Type text rakha hai taaki internal formatting handle ho sake
                  inputMode="numeric"
                  placeholder="98765 XXXXX"
                  className={`w-full p-5 pl-16 rounded-2xl bg-slate-50 border-2 outline-none font-bold text-2xl transition-all ${inputValue.length > 0 && inputValue.length < 10
                    ? 'border-orange-300 text-slate-900'
                    : 'border-transparent text-slate-900 focus:border-[#c1121f]'
                    }`}
                  style={{ color: '#0f172a' }} // Forced black color taaki dikhai de
                  value={inputValue}
                  onChange={handleInputChange}
                />
                {inputValue.length > 0 && inputValue.length < 10 && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-orange-400">
                    <AlertCircle size={20} />
                  </div>
                )}
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || inputValue.length !== 10}
                className="w-full bg-[#c1121f] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-red-100 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : "GENERATE STICKER"}
              </button>

              <p className="text-center text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-widest">
                Enter 10 digits to enable button
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="sticker-preview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <button
              onClick={() => setShowSticker(false)}
              className="mb-6 cursor-pointer flex items-center gap-2 text-slate-500 font-bold hover:text-[#c1121f] transition-all"
            >
              <ArrowLeft size={18} /> Back to Edit
            </button>

            <div className="bg-white p-4 rounded-[55px] shadow-2xl">
              <QrSticker ref={cardRef} phone={inputValue} />
            </div>

            <button
              onClick={downloadSticker}
              disabled={isDownloading}
              className="mt-12 bg-slate-900 hover:bg-black cursor-pointer text-white px-12 py-5 rounded-full font-black flex items-center gap-3 shadow-2xl transition-all hover:scale-105"
            >
              {isDownloading ? <Loader2 className="animate-spin" /> : <Download size={22} />}
              DOWNLOAD PNG
            </button>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}