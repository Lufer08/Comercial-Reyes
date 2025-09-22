// ...existing code...
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

import React, { useState } from "react";

// ...existing code...

const Footer: React.FC = () => {
// ...existing code...
  const [open, setOpen] = useState<string | null>(null);
  return (
    <footer className="w-full bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-8 mt-12 shadow-inner">
      {/* Desktop layout */}
      <div className="max-w-7xl mx-auto px-6 hidden md:flex flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-2xl font-bold mb-2">Comercial Reyes</span>
          <p className="text-blue-100 text-sm mb-2 text-center md:text-left">Excelencia y confianza en productos para la cocina</p>
          <p className="text-blue-100 text-xs">© 2025 Comercial Reyes. Todos los derechos reservados.</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-semibold text-lg mb-1">Redes</span>
          <div className="flex gap-4 mt-1">
            <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Facebook"><FaFacebookF className="w-6 h-6" /></a>
            <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Instagram"><FaInstagram className="w-6 h-6" /></a>
            <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Twitter"><FaTwitter className="w-6 h-6" /></a>
            <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Whatsapp"><FaWhatsapp className="w-6 h-6" /></a>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-end gap-2">
          <span className="font-semibold text-lg mb-1">Contacto</span>
          <p className="text-blue-100 text-sm">Av. Central 123, Ciudad, País</p>
          <p className="text-blue-100 text-sm">+56 9 1234 5678</p>
          <p className="text-blue-100 text-sm">contacto@comercialreyes.com</p>
        </div>
      </div>
      {/* Mobile layout: acordeón */}
      <div className="max-w-7xl mx-auto px-6 md:hidden">
        {/* Comercial Reyes */}
        <div className="border-b border-blue-800 py-2">
          <button
            className="w-full text-left font-semibold text-lg text-white flex justify-between items-center py-2 focus:outline-none"
            onClick={() => setOpen(open === 'reyes' ? null : 'reyes')}
          >
            Comercial Reyes
            <span className="ml-2">{open === 'reyes' ? "▲" : "▼"}</span>
          </button>
          {open === 'reyes' && (
            <div className="pl-4 py-2">
              <p className="text-blue-100 text-sm mb-2 text-center">Excelencia y confianza en productos para la cocina</p>
              <p className="text-blue-100 text-xs">© 2025 Comercial Reyes. Todos los derechos reservados.</p>
            </div>
          )}
        </div>
        {/* Contacto */}
        <div className="border-b border-blue-800 py-2">
          <button
            className="w-full text-left font-semibold text-lg text-white flex justify-between items-center py-2 focus:outline-none"
            onClick={() => setOpen(open === 'contacto' ? null : 'contacto')}
          >
            Contacto
            <span className="ml-2">{open === 'contacto' ? "▲" : "▼"}</span>
          </button>
          {open === 'contacto' && (
            <div className="pl-4 py-2">
              <p className="text-blue-100 text-sm">Av. Central 123, Ciudad, País</p>
              <p className="text-blue-100 text-sm">+56 9 1234 5678</p>
              <p className="text-blue-100 text-sm">contacto@comercialreyes.com</p>
            </div>
          )}
        </div>
        {/* Redes */}
        <div className="border-b border-blue-800 py-2">
          <button
            className="w-full text-left font-semibold text-lg text-white flex justify-between items-center py-2 focus:outline-none"
            onClick={() => setOpen(open === 'redes' ? null : 'redes')}
          >
            Redes
            <span className="ml-2">{open === 'redes' ? "▲" : "▼"}</span>
          </button>
          {open === 'redes' && (
            <div className="pl-4 py-2 flex gap-4">
              <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Facebook"><FaFacebookF className="w-6 h-6" /></a>
              <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Instagram"><FaInstagram className="w-6 h-6" /></a>
              <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Twitter"><FaTwitter className="w-6 h-6" /></a>
              <a href="#" className="text-blue-100 hover:text-white transition" aria-label="Whatsapp"><FaWhatsapp className="w-6 h-6" /></a>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
