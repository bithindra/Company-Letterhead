import React, { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Printer, Download, FileText, Layout, Type, Calendar, User, MapPin, Globe, Phone, Mail, PenTool } from 'lucide-react';
import { motion } from 'motion/react';

// Types
interface LetterData {
  recipientName: string;
  recipientAddress: string;
  date: string;
  subject: string;
  body: string;
  senderName: string;
  senderTitle: string;
  logo: string | null;
  signature: string | null;
}

const initialData: LetterData = {
  recipientName: "John Doe",
  recipientAddress: "123 Business Rd.\nCity, State, 12345",
  date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  subject: "Proposal for Brand Strategy Consultation",
  body: `Dear Mr. Doe,

Thank you for the opportunity to present our proposal for your upcoming brand strategy initiative. At Brand Vibe Consulting, we specialize in transforming businesses through strategic design and compelling storytelling.

We have reviewed your requirements and believe our team is uniquely positioned to help you achieve your goals. Our approach combines data-driven insights with creative excellence to deliver measurable results.

Please find attached the detailed scope of work and timeline for your review. We look forward to the possibility of collaborating with you.

Sincerely,`,
  senderName: "Alex Morgan",
  senderTitle: "Senior Consultant",
  logo: null,
  signature: null,
};

export default function App() {
  const [data, setData] = useState<LetterData>(initialData);
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `BrandVibe_Letter_${data.recipientName.replace(/\s+/g, '_')}`,
  });

  const handleChange = (field: keyof LetterData, value: string | null) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('logo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('signature', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-900">
      {/* Sidebar / Input Panel */}
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-full md:w-96 bg-white border-r border-slate-200 shadow-sm flex flex-col h-screen overflow-hidden print:hidden"
      >
        <div className="p-6 border-b border-slate-100 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Layout className="w-5 h-5 text-orange-500" />
            <div>
              <h1 className="font-bold text-lg tracking-tight leading-none">Brand Vibe</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Letterhead Generator</p>
            </div>
          </div>
          <button 
            onClick={() => setData(initialData)}
            className="text-xs text-slate-400 hover:text-white underline decoration-slate-600 underline-offset-2 transition-colors"
          >
            Reset
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Section: Branding */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Layout className="w-3 h-3" /> Branding
            </h2>
            
            {/* Logo Upload */}
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Company Logo</label>
              <div className="flex items-center gap-2">
                <label className="flex-1 cursor-pointer group">
                  <div className="flex items-center justify-center w-full px-3 py-2 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-xs text-slate-500 hover:bg-slate-100 hover:border-orange-500 transition-all">
                    <span className="truncate">{data.logo ? 'Change Logo' : 'Upload Logo'}</span>
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </div>
                </label>
                {data.logo && (
                  <button 
                    onClick={() => handleChange('logo', null)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove Logo"
                  >
                    <span className="sr-only">Remove</span>
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Signature Upload */}
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Digital Signature</label>
              <div className="flex items-center gap-2">
                <label className="flex-1 cursor-pointer group">
                  <div className="flex items-center justify-center w-full px-3 py-2 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-xs text-slate-500 hover:bg-slate-100 hover:border-orange-500 transition-all">
                    <span className="truncate">{data.signature ? 'Change Signature' : 'Upload Signature'}</span>
                    <input type="file" accept="image/*" onChange={handleSignatureUpload} className="hidden" />
                  </div>
                </label>
                {data.signature && (
                  <button 
                    onClick={() => handleChange('signature', null)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove Signature"
                  >
                    <span className="sr-only">Remove</span>
                    ×
                  </button>
                )}
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Recommended: PNG with transparent background</p>
            </div>
          </div>

          {/* Section: Meta */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-3 h-3" /> Date & Recipient
            </h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Date</label>
                <input 
                  type="text" 
                  value={data.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Recipient Name</label>
                <input 
                  type="text" 
                  value={data.recipientName}
                  onChange={(e) => handleChange('recipientName', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Recipient Address</label>
                <textarea 
                  value={data.recipientAddress}
                  onChange={(e) => handleChange('recipientAddress', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section: Content */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-3 h-3" /> Content
            </h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Subject Line</label>
                <input 
                  type="text" 
                  value={data.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Body Text</label>
                <textarea 
                  value={data.body}
                  onChange={(e) => handleChange('body', e.target.value)}
                  rows={12}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Section: Sign-off */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <User className="w-3 h-3" /> Sender
            </h2>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Name</label>
                <input 
                  type="text" 
                  value={data.senderName}
                  onChange={(e) => handleChange('senderName', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Title</label>
                <input 
                  type="text" 
                  value={data.senderTitle}
                  onChange={(e) => handleChange('senderTitle', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
              </div>
            </div>
          </div>

        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50">
          <button 
            onClick={() => handlePrint()}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-xl font-medium transition-colors shadow-lg shadow-slate-900/10 active:scale-[0.98]"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </motion.div>

      {/* Main Preview Area */}
      <div className="flex-1 bg-slate-100 p-8 md:p-12 overflow-y-auto flex justify-center items-start print:p-0 print:bg-white print:overflow-visible">
        <div className="max-w-[210mm] w-full print:max-w-none print:w-full">
          <div className="mb-4 flex justify-between items-center md:hidden print:hidden">
             <h2 className="font-bold text-slate-700">Preview</h2>
          </div>
          
          {/* A4 Paper Container */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white shadow-2xl mx-auto print:shadow-none print:mx-0 print:w-full print:h-screen flex flex-col"
            style={{ 
              width: '210mm', 
              minHeight: '297mm',
            }}
          >
            {/* Printable Content */}
            <div ref={componentRef} className="w-full flex-1 flex flex-col relative bg-white text-slate-900">
              
              {/* Header */}
              <div className="px-12 pt-12 pb-8 flex justify-between items-end border-b-2 border-orange-500">
                <div className="flex items-center gap-4">
                  {data.logo && (
                    <img 
                      src={data.logo} 
                      alt="Company Logo" 
                      className="h-12 w-auto object-contain" 
                    />
                  )}
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                      Brand Vibe <span className="text-orange-500">Consulting</span>
                    </h1>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-medium">Fueling Growth, Amplifying Brands</p>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-500 leading-relaxed">
                  <p className="font-medium text-slate-900">www.brandvibe.co.in</p>
                  <p>info@brandvibe.co.in</p>
                  <p>+91 8584958171</p>
                </div>
              </div>

              {/* Watermark / Background Element */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
                <h1 className="text-[120px] font-bold -rotate-45 whitespace-nowrap">Brand Vibe</h1>
              </div>

              {/* Body Content */}
              <div className="px-12 py-12 flex-1 relative z-10">
                
                {/* Meta */}
                <div className="mb-12 flex justify-between items-start">
                  <div className="text-sm text-slate-600 leading-relaxed">
                    <p className="font-bold text-slate-900 mb-1">{data.recipientName}</p>
                    <div className="whitespace-pre-line">{data.recipientAddress}</div>
                  </div>
                  <div className="text-sm font-medium text-slate-900">
                    {data.date}
                  </div>
                </div>

                {/* Subject */}
                {data.subject && (
                  <div className="mb-8">
                    <span className="font-bold text-slate-900 uppercase text-sm border-b border-slate-300 pb-1 inline-block">
                      Subject: {data.subject}
                    </span>
                  </div>
                )}

                {/* Letter Body */}
                <div className="prose prose-slate max-w-none text-justify text-sm leading-7 text-slate-800 whitespace-pre-line font-serif">
                  {data.body}
                </div>

                {/* Sign-off */}
                <div className="mt-16">
                  <div className="h-16 mb-4 relative">
                    {/* Space for signature */}
                    {data.signature ? (
                      <img 
                        src={data.signature} 
                        alt="Signature" 
                        className="h-full max-w-[200px] object-contain object-left" 
                      />
                    ) : (
                      <p className="font-handwriting text-2xl text-slate-600 italic opacity-50 select-none">
                        {/* Placeholder for real signature if implemented later */}
                        Signed electronically
                      </p>
                    )}
                  </div>
                  <p className="font-bold text-slate-900">{data.senderName}</p>
                  <p className="text-sm text-slate-500 uppercase tracking-wide">{data.senderTitle}</p>
                </div>

              </div>

              {/* Footer */}
              <div className="mt-auto">
                <div className="bg-slate-900 text-white px-12 py-8 text-[10px]">
                  <div className="flex items-start justify-between gap-8">
                    
                    {/* Address */}
                    <div className="flex items-start gap-3 opacity-80 max-w-[60%]">
                      <MapPin className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                      <p className="leading-relaxed tracking-wide">
                        Innov8, 4th Floor, A Wing, Times Square Building, <br className="hidden sm:block" />
                        Marol, Andheri (E), Mumbai-400059
                      </p>
                    </div>

                    {/* Branding & Web */}
                    <div className="text-right shrink-0 flex flex-col items-end gap-2">
                      <div className="font-bold text-lg text-white tracking-widest uppercase leading-none">
                        Brand <span className="text-orange-500">Vibe</span>
                      </div>
                      <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
                        <Globe className="w-3 h-3" />
                        <span className="tracking-wider">www.brandvibe.co.in</span>
                      </div>
                    </div>

                  </div>
                </div>
                {/* Decorative bottom bar */}
                <div className="h-3 bg-orange-500 w-full"></div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            background: white;
          }
          /* Hide everything that isn't the letterhead */
          body > *:not(#root) {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
