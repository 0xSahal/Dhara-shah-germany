import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919998973263?text=Hi%20Dhara%20Ma'am%2C%20I%20am%20interested%20in%20learning%20German."
      target="_blank"
      rel="noopener noreferrer"
      id="whatsapp-fab"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-whatsapp rounded-full flex items-center justify-center shadow-lg animate-pulse-soft group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="text-white" fill="white" />
      {/* Tooltip */}
      <span className="absolute right-full mr-3 bg-german-black text-white text-xs font-medium px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat on WhatsApp
      </span>
    </a>
  );
}
