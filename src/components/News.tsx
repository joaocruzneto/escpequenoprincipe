
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';

const News = () => {
  const newsItems = [
    {
      title: 'Alunos vencem Olimpíada de Matemática',
      date: '10 de Abril, 2025',
      excerpt: 'Estudantes do 9º ano conquistaram medalhas na Olimpíada Brasileira de Matemática das Escolas Públicas e Privadas.',
      category: 'Conquistas',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    },
    {
      title: 'Projeto de Ciências recebe menção honrosa',
      date: '2 de Abril, 2025',
      excerpt: 'Projeto desenvolvido pelos alunos do Ensino Médio foi reconhecido em feira estadual de ciências.',
      category: 'Projetos',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f8e1c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    },
    {
      title: 'Novas instalações do laboratório de ciências',
      date: '27 de Março, 2025',
      excerpt: 'Inauguramos o novo laboratório com equipamentos de última geração para aulas práticas de ciências.',
      category: 'Infraestrutura',
      image: 'https://images.unsplash.com/photo-1561129612-3f0048be2656?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80'
    }
  ];

  const events = [
    {
      title: 'Reunião de Pais e Mestres',
      date: '15 de Maio, 2025',
      time: '19:00',
      location: 'Auditório Principal'
    },
    {
      title: 'Feira de Ciências',
      date: '22 de Maio, 2025',
      time: '09:00 - 17:00',
      location: 'Pátio Central'
    },
    {
      title: 'Jogos Interclasses',
      date: '5-10 de Junho, 2025',
      time: 'Horários Variados',
      location: 'Quadras Esportivas'
    },
    {
      title: 'Festival Cultural',
      date: '20 de Junho, 2025',
      time: '14:00 - 21:00',
      location: 'Em toda a escola'
    }
  ];

  return (
    <section className="section-padding bg-school-light-gray" id="noticias">
      <div className="container mx-auto px-4">
        <Tabs defaultValue="news" className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h2 className="section-title mb-2">Notícias e Eventos</h2>
              <p className="section-subtitle mb-4 md:mb-0">Fique por dentro do que acontece em nossa escola</p>
            </div>
            <TabsList>
              <TabsTrigger value="news">Notícias</TabsTrigger>
              <TabsTrigger value="events" id="eventos">Eventos</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="news" className="mt-0">
            <div className="grid md:grid-cols-3 gap-6">
              {newsItems.map((item, index) => (
                <Card key={index} className="overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 bg-school-blue text-white px-3 py-1">
                      {item.category}
                    </div>
                  </div>
                  <CardHeader>
                    <CardDescription>{item.date}</CardDescription>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">{item.excerpt}</p>
                    <Button variant="link" className="text-school-blue p-0 hover:text-school-light-blue">
                      Leia mais →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button className="btn-primary">Ver Todas as Notícias</Button>
            </div>
          </TabsContent>

          <TabsContent value="events" className="mt-0">
            <div className="grid md:grid-cols-2 gap-6">
              {events.map((event, index) => (
                <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-start space-x-4">
                    <div className="bg-school-blue text-white p-3 rounded-md flex flex-col items-center justify-center min-w-[70px]">
                      <Calendar className="h-6 w-6 mb-1" />
                      <span className="text-xs">{event.date.split(' ')[0]}</span>
                      <span className="font-bold">{event.date.split(' ')[1]}</span>
                    </div>
                    <div>
                      <CardTitle className="text-xl">{event.title}</CardTitle>
                      <CardDescription className="mt-1">{event.time} • {event.location}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="flex justify-end">
                    <Button variant="outline" className="text-school-blue border-school-blue hover:bg-school-blue hover:text-white">
                      Adicionar ao Calendário
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button className="btn-primary">Ver Calendário Completo</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default News;
