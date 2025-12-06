
import React from 'react';
import { GraduationCap, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-school-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <GraduationCap className="h-8 w-8 mr-2" />
              <span className="font-montserrat font-bold text-xl">Escola Progresso</span>
            </div>
            <p className="mb-4 text-gray-300">
              Comprometidos com a educação de qualidade desde 1995.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-school-gold transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-school-gold transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-school-gold transition-colors" aria-label="Youtube">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-school-gold transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-4">Links Rápidos</h5>
            <ul className="space-y-3">
              <li><a href="#sobre" className="text-gray-300 hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#programas" className="text-gray-300 hover:text-white transition-colors">Programas</a></li>
              <li><a href="#noticias" className="text-gray-300 hover:text-white transition-colors">Notícias</a></li>
              <li><a href="#eventos" className="text-gray-300 hover:text-white transition-colors">Eventos</a></li>
              <li><a href="#contato" className="text-gray-300 hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-4">Programas</h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Educação Infantil</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Ensino Fundamental I</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Ensino Fundamental II</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Ensino Médio</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Atividades Extracurriculares</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-4">Contato</h5>
            <address className="not-italic">
              <p className="mb-2">Av. Educação, 1500 - Centro</p>
              <p className="mb-2">Cidade - Estado, 00000-000</p>
              <p className="mb-2">contato@escolaprogresso.edu.br</p>
              <p>(11) 5555-5555</p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Escola Progresso. Todos os direitos reservados.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Mapa do Site</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
