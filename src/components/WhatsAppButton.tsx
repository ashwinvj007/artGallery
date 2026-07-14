'use client';

interface WhatsAppButtonProps {
  title: string;
  id: string;
  scale: string;
}

export default function WhatsAppButton({ title, id, scale }: WhatsAppButtonProps) {
  const executeRouting = () => {
    // Replace with your real phone number (include country code, no symbols)
    const phoneNumber = "919000000000"; 
    
    const message = `Hello Studio Apex. I am looking to initiate a custom commission brief regarding:\n\n` +
                    `• Asset Name: ${title}\n` +
                    `• Reference ID: ${id}\n` +
                    `• Intended Scale: ${scale}\n\n` +
                    `Please let me know your current production slot availability and initial estimate criteria.`;

    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <button
      onClick={executeRouting}
      className="w-full mt-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-[11px] uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 rounded-sm"
    >
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.66.986 3.298 1.448 4.861 1.449 5.481 0 9.938-4.458 9.94-9.94.003-2.656-1.03-5.153-2.91-7.034C16.6 1.747 14.113.714 11.991.714c-5.485 0-9.94 4.457-9.944 9.94-.001 1.83.5 3.613 1.447 5.179L2.43 21.847l6.217-1.63z" />
      </svg>
      <span>Transmit Brief via WhatsApp</span>
    </button>
  );
}
