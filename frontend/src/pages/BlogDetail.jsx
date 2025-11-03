import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/mockData';
import { Calendar, ArrowLeft, Tag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const BlogDetail = () => {
  const { id } = useParams();
  const article = articles.find(a => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <Button asChild>
            <Link to="/blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button variant="ghost" asChild>
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Featured Image */}
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-96 object-cover"
            />

            {/* Content */}
            <div className="p-8 md:p-12">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge className="bg-primary">{article.category}</Badge>
                <div className="flex items-center text-gray-500">
                  <Calendar className="h-4 w-4 mr-2" />
                  {article.date}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                {article.title}
              </h1>

              {/* Excerpt */}
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {article.excerpt}
              </p>

              {/* Main Content - Mock */}
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  This is a detailed article about {article.title.toLowerCase()}. The content explores various aspects of the topic, providing insights and valuable information for readers interested in real estate development and investment.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">Key Highlights</h2>
                <ul className="list-disc list-inside space-y-2 mb-6">
                  <li>Comprehensive analysis of market trends</li>
                  <li>Expert opinions and industry insights</li>
                  <li>Practical recommendations for investors</li>
                  <li>Future outlook and projections</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-4">Understanding the Impact</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  The real estate sector continues to evolve with new developments, technologies, and market dynamics. This article delves deep into these changes and their implications for stakeholders across the ecosystem.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">Looking Ahead</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  As we move forward, it's crucial to stay informed about industry trends and make educated decisions. Shivalik Group continues to lead the way in sustainable and innovative real estate development.
                </p>
              </div>

              {/* Tags */}
              <div className="mt-12 pt-8 border-t">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-semibold text-gray-700">Tags:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Real Estate</Badge>
                  <Badge variant="outline">Investment</Badge>
                  <Badge variant="outline">Ahmedabad</Badge>
                  <Badge variant="outline">{article.category}</Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.filter(a => a.id !== id).slice(0, 2).map(relatedArticle => (
                <Link
                  key={relatedArticle.id}
                  to={`/blog/${relatedArticle.id}`}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={relatedArticle.image}
                    alt={relatedArticle.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2">{relatedArticle.date}</div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                      {relatedArticle.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;
