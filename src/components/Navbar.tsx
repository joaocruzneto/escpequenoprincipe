import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Book, GraduationCap, Menu, X } from 'lucide-react';
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <GraduationCap className="h-8 w-8 text-school-blue mr-2" />
          <a href="/" className="font-montserrat font-bold text-xl text-school-blue my-0 px-[21px]">Escola Pequeno Príncipe</a>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#sobre" className="text-school-dark-gray hover:text-school-blue font-medium">Sobre Nós</a>
          <a href="#programas" className="text-school-dark-gray hover:text-school-blue font-medium">Programas</a>
          <a href="#noticias" className="text-school-dark-gray hover:text-school-blue font-medium">Notícias</a>
          <a href="#eventos" className="text-school-dark-gray hover:text-school-blue font-medium">Eventos</a>
          <a href="#contato" className="text-school-dark-gray hover:text-school-blue font-medium">Contato</a>
          <Button className="btn-primary">
            <Book className="h-4 w-4 mr-2" />
            Área do Aluno
          </Button>
        </div>
        
        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden text-school-blue">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && <div className="md:hidden bg-white shadow-lg animate-slide-in">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="#sobre" className="text-school-dark-gray hover:text-school-blue font-medium py-2 border-b border-gray-100" onClick={toggleMenu}>
              Sobre Nós
            </a>
            <a href="#programas" className="text-school-dark-gray hover:text-school-blue font-medium py-2 border-b border-gray-100" onClick={toggleMenu}>
              Programas
            </a>
            <a href="#noticias" className="text-school-dark-gray hover:text-school-blue font-medium py-2 border-b border-gray-100" onClick={toggleMenu}>
              Notícias
            </a>
            <a href="#eventos" className="text-school-dark-gray hover:text-school-blue font-medium py-2 border-b border-gray-100" onClick={toggleMenu}>
              Eventos
            </a>
            <a href="#contato" className="text-school-dark-gray hover:text-school-blue font-medium py-2 border-b border-gray-100" onClick={toggleMenu}>
              Contato
            </a>
            <Button className="btn-primary w-full">
              <Book className="h-4 w-4 mr-2" />
              Área do Aluno
            </Button>
          </div>
        </div>}
    </nav>;
};
export default Navbar;