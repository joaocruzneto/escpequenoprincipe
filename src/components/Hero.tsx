
import React from 'react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-r from-school-blue to-school-light-blue text-white">
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517486808906-6ca8b3f8e1c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-20"
      />
      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Educação de Qualidade para o Futuro
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Formando cidadãos críticos, criativos e preparados para os desafios do mundo moderno.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="btn-secondary text-lg px-8 py-6">
              Conheça Nossa Escola
            </Button>
            <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-school-blue text-lg px-8 py-6">
              Agende uma Visita
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
};

export default Hero;
