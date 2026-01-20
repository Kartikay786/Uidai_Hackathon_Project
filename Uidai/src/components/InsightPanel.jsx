import { Lightbulb } from 'lucide-react';

export const InsightsPanel = () => {
  const insights = [
    {
      title: 'Enrolment Surge in Urban Centers',
      description:
        'Metropolitan districts show 34% higher enrolment rates compared to rural areas, suggesting the need for enhanced rural outreach programs.',
    },
    {
      title: 'Demographic Update Concentration',
      description:
        'Age group 17+ accounts for 65% of demographic updates, primarily driven by address changes in employment migration corridors.',
    },
    {
      title: 'Biometric Quality Improvement',
      description:
        'Recent biometric update success rate increased by 15.7%, attributed to upgraded capture devices in Tier-2 cities.',
    },
    {
      title: 'Regional Disparities',
      description:
        'Top 5 states contribute to 58% of total updates, indicating potential infrastructure gaps in emerging regions requiring immediate attention.',
    },
    {
      title: 'Policy Recommendation',
      description:
        'Deploy mobile enrolment units to 23 anomalous districts experiencing unprecedented demand spikes to prevent service bottlenecks.',
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-[#FE981E]" />
        <h3 className="text-lg font-semibold text-[#0F123F]">Key Insights & Recommendations</h3>
      </div>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="border-l-4 border-[#FE981E] pl-4 py-2">
            <h4 className="font-semibold text-[#0F123F] text-sm mb-1">{insight.title}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{insight.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
