
import React, { useState, useEffect } from 'react';
import { Instagram } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const InstagramFeed = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // TODO: Substituir com seu token de acesso do Instagram
  const accessToken = '';
  const accountId = '';

  useEffect(() => {
    const fetchInstagramPosts = async () => {
      try {
        if (!accessToken) {
          setError('Token de acesso do Instagram não configurado');
          setLoading(false);
          return;
        }

        const response = await fetch(
          `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,timestamp&access_token=${accessToken}`
        );
        
        const data = await response.json();
        
        if (data.error) {
          throw new Error(data.error.message);
        }
        
        setPosts(data.data.slice(0, 6));
      } catch (err) {
        setError('Erro ao carregar posts do Instagram');
        console.error('Erro ao buscar posts do Instagram:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInstagramPosts();
  }, [accessToken]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-school-blue"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Instagram className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section className="section-padding bg-white" id="instagram">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8">
          <Instagram className="w-8 h-8 text-school-blue" />
          <h2 className="section-title mb-0">Instagram @escolaoficial</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow">
              <a href={post.permalink} target="_blank" rel="noopener noreferrer">
                <div className="relative aspect-square">
                  <img
                    src={post.media_url}
                    alt={post.caption?.substring(0, 100) || 'Post do Instagram'}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {post.caption || 'Sem legenda'}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(post.timestamp).toLocaleDateString('pt-BR')}
                  </p>
                </CardContent>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
