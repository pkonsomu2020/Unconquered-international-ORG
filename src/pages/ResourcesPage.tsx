import Resources from '../components/Resources';
import { FileText, BookOpen, Video, Download } from 'lucide-react';

const resourceCategories = [
  {
    icon: FileText,
    title: 'Reports & Publications',
    description: 'Annual reports, research findings, and impact assessments',
    count: '25+ documents',
  },
  {
    icon: BookOpen,
    title: 'Training Materials',
    description: 'Comprehensive guides, toolkits, and curriculum resources',
    count: '40+ resources',
  },
  {
    icon: Video,
    title: 'Video Tutorials',
    description: 'Step-by-step video guides and recorded workshops',
    count: '30+ videos',
  },
  {
    icon: Download,
    title: 'Templates & Tools',
    description: 'Business plans, budgets, and practical templates',
    count: '50+ templates',
  },
];

const featuredResources = [
  {
    title: 'Women Entrepreneurship Guide 2024',
    description: 'Comprehensive 120-page guide covering business planning, funding strategies, market entry, and scaling for aspiring women entrepreneurs across Africa.',
    category: 'Guide',
    pages: '120 pages',
    downloads: '2,500+',
  },
  {
    title: 'Youth Leadership Training Toolkit',
    description: 'Complete toolkit with exercises, case studies, frameworks, and assessment tools for developing leadership skills in young people.',
    category: 'Toolkit',
    pages: '85 pages',
    downloads: '1,800+',
  },
  {
    title: 'Annual Impact Report 2023',
    description: 'Detailed overview of our programs, reach, outcomes, financial transparency, and stories of transformation from the past year.',
    category: 'Report',
    pages: '45 pages',
    downloads: '3,200+',
  },
  {
    title: 'Skills Development Curriculum',
    description: 'Structured curriculum for technical and soft skills training programs across multiple sectors including tech, business, and vocational trades.',
    category: 'Curriculum',
    pages: '200 pages',
    downloads: '1,500+',
  },
  {
    title: 'Digital Marketing Masterclass',
    description: 'Complete guide to digital marketing including social media strategy, content creation, SEO basics, and analytics for small businesses.',
    category: 'Guide',
    pages: '95 pages',
    downloads: '2,100+',
  },
  {
    title: 'Financial Literacy Workbook',
    description: 'Interactive workbook covering personal finance, budgeting, saving, investing, and financial planning for individuals and families.',
    category: 'Workbook',
    pages: '60 pages',
    downloads: '2,800+',
  },
];

export default function ResourcesPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Resources Hub</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Access our comprehensive library of training materials, reports, toolkits, and guides designed to support your journey.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Resource Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {resourceCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={index} className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                  <p className="text-blue-600 font-semibold">{category.count}</p>
                </div>
              );
            })}
          </div>

          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Featured Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredResources.map((resource, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {resource.category}
                  </span>
                  <Download className="h-6 w-6 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">{resource.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>{resource.pages}</span>
                    <span>•</span>
                    <span>{resource.downloads} downloads</span>
                  </div>
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Resources />

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Need Custom Resources?</h2>
          <p className="text-xl text-gray-300 mb-8">
            We can develop tailored training materials and resources for your organization or community.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
