import { FileText, Download, BookOpen, FileSpreadsheet } from 'lucide-react';

const defaultResources = [
  {
    title: 'Women Entrepreneurship Guide 2024',
    description: 'Comprehensive guide covering business planning, funding strategies, and market entry for aspiring women entrepreneurs.',
    resource_type: 'guide',
    file_url: '#',
  },
  {
    title: 'Youth Leadership Training Toolkit',
    description: 'Complete toolkit with exercises, case studies, and frameworks for developing leadership skills in young people.',
    resource_type: 'toolkit',
    file_url: '#',
  },
  {
    title: 'Annual Impact Report 2023',
    description: 'Detailed overview of our programs, reach, outcomes, and financial transparency for the past year.',
    resource_type: 'report',
    file_url: '#',
  },
  {
    title: 'Skills Development Curriculum',
    description: 'Structured curriculum for technical and soft skills training programs across multiple sectors.',
    resource_type: 'guide',
    file_url: '#',
  },
];

const iconMap: Record<string, typeof FileText> = {
  report: FileText,
  guide: BookOpen,
  toolkit: FileSpreadsheet,
  article: FileText,
};

export default function Resources() {
  const displayResources = defaultResources;

  return (
    <section id="resources" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Resources Hub
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access our library of training materials, reports, toolkits, and guides designed to support your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayResources.map((resource, index) => {
              const Icon = iconMap[resource.resource_type] || FileText;

              return (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                      <Icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {resource.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                          {resource.resource_type}
                        </span>
                        <a
                          href={resource.file_url}
                          className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors text-sm"
                        >
                          <Download className="mr-1 h-4 w-4" />
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Looking for specific resources or training materials?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
