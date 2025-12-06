
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Book, School, GraduationCap, Library } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Book className="h-12 w-12 text-school-blue mb-4" />,
      title: 'Excelência Acadêmica',
      description: 'Comprometimento com o mais alto padrão de ensino e aprendizagem.'
    },
    {
      icon: <School className="h-12 w-12 text-school-blue mb-4" />,
      title: 'Integridade',
      description: 'Promovemos valores éticos e morais em todas as nossas atividades.'
    },
    {
      icon: <GraduationCap className="h-12 w-12 text-school-blue mb-4" />,
      title: 'Inovação',
      description: 'Buscamos constantemente novas formas de ensinar e aprender.'
    },
    {
      icon: <Library className="h-12 w-12 text-school-blue mb-4" />,
      title: 'Comunidade',
      description: 'Valorizamos o sentimento de pertencimento e cooperação entre todos.'
    }
  ];

  return (
    <section id="sobre" className="section-padding bg-school-light-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mx-auto after:right-0 after:left-0 after:mx-auto">Sobre Nossa Escola</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Há mais de 25 anos formando alunos preparados para os desafios acadêmicos e da vida.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-school-blue mb-4">Nossa História</h3>
            <p className="mb-4">
              Fundada em 1995, a Escola Progresso nasceu com a missão de oferecer educação de qualidade 
              que prepare os alunos não apenas para exames e vestibulares, mas para a vida em sociedade.
            </p>
            <p className="mb-4">
              Ao longo desses anos, crescemos e evoluímos, sempre mantendo nosso compromisso com a excelência 
              acadêmica e a formação integral dos estudantes.
            </p>
            <p>
              Hoje, somos reconhecidos como uma instituição de referência, com resultados expressivos em 
              vestibulares e olimpíadas de conhecimento, fruto de um trabalho sério e comprometido de toda nossa equipe.
            </p>
          </div>
          <div className="relative h-64 md:h-auto rounded-lg overflow-hidden shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
              alt="Alunos estudando" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-school-blue mb-8 text-center">Nossos Valores</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-xl transition-shadow">
              <CardContent className="flex flex-col items-center text-center p-6">
                {value.icon}
                <h4 className="text-xl font-bold text-school-blue mb-2">{value.title}</h4>
                <p>{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
