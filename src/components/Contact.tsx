
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria implementada a lógica de envio do formulário
    console.log("Formulário enviado");
  };

  return (
    <section id="contato" className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mx-auto after:right-0 after:left-0 after:mx-auto">Entre em Contato</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Estamos à disposição para esclarecer dúvidas e fornecer mais informações sobre nossa escola.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-school-blue mb-6">Informações de Contato</h3>
            
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-2">Endereço</h4>
              <p>Av. Educação, 1500 - Centro</p>
              <p>Cidade - Estado, 00000-000</p>
            </div>
            
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-2">Telefone</h4>
              <p>(11) 5555-5555 (Secretaria)</p>
              <p>(11) 5555-5556 (Coordenação)</p>
            </div>
            
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-2">Email</h4>
              <p>contato@escolaprogresso.edu.br</p>
              <p>secretaria@escolaprogresso.edu.br</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-2">Horário de Funcionamento</h4>
              <p>Segunda a Sexta: 7h às 18h</p>
              <p>Sábado: 8h às 12h (Secretaria)</p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-school-blue mb-6">Envie uma Mensagem</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-medium">Nome Completo*</label>
                  <Input id="name" placeholder="Seu nome" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-medium">Email*</label>
                  <Input id="email" type="email" placeholder="seu@email.com" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="phone" className="font-medium">Telefone</label>
                <Input id="phone" placeholder="(00) 00000-0000" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="font-medium">Assunto*</label>
                <Input id="subject" placeholder="Assunto da mensagem" required />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="font-medium">Mensagem*</label>
                <Textarea id="message" placeholder="Digite sua mensagem aqui" rows={5} required />
              </div>
              
              <Button type="submit" className="btn-primary w-full">Enviar Mensagem</Button>
            </form>
          </div>
        </div>

        <div className="mt-16">
          <div className="rounded-lg overflow-hidden shadow-md h-80">
            {/* Aqui estaria um mapa interativo, mas para simplicidade usamos uma imagem estática */}
            <div className="w-full h-full bg-gray-300 flex items-center justify-center">
              <p className="text-gray-600 text-lg">Mapa da Localização da Escola</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
