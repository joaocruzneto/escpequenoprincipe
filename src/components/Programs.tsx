
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Programs = () => {
  const programs = [
    {
      title: 'Educação Infantil',
      ageRange: '2 a 5 anos',
      description: 'O início da jornada educacional com foco no desenvolvimento socioemocional, linguagem e habilidades motoras através de brincadeiras e atividades lúdicas.',
      image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    },
    {
      title: 'Ensino Fundamental I',
      ageRange: '6 a 10 anos',
      description: 'Desenvolvimento das habilidades básicas de leitura, escrita e matemática, além de ciências, estudos sociais e artes, com metodologia ativa e projetos interdisciplinares.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    },
    {
      title: 'Ensino Fundamental II',
      ageRange: '11 a 14 anos',
      description: 'Aprofundamento do conhecimento acadêmico com professores especializados em cada disciplina, preparando os alunos para o pensamento crítico e os desafios do ensino médio.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    },
    {
      title: 'Ensino Médio',
      ageRange: '15 a 17 anos',
      description: 'Preparação abrangente para os vestibulares e ENEM, com aulas avançadas, simulados regulares e orientação vocacional para ajudar na escolha profissional.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    }
  ];

  return (
    <section id="programas" className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mx-auto after:right-0 after:left-0 after:mx-auto">Nossos Programas</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Oferecemos uma educação completa em todos os níveis, com metodologias inovadoras e ambiente seguro para aprendizado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-school-blue">{program.title}</CardTitle>
                <CardDescription className="text-school-gold font-medium">{program.ageRange}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{program.description}</p>
                <Button variant="outline" className="text-school-blue border-school-blue hover:bg-school-blue hover:text-white">
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button className="btn-primary">Ver Todos os Programas</Button>
        </div>
      </div>
    </section>
  );
};

export default Programs;
