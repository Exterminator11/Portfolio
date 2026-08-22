"use client"

import React, { useState } from 'react';

const Experience = () => {
  const [selectedCompany, setSelectedCompany] = useState('Acentra Health');

  const companies = {
    'Acentra Health': {
      positions: [
        {
          role: 'Associate AI/ML Engineer',
          period: 'August 2026 - Present',
          responsibilities: ["Designing evals for AI agents to assess their performance in real-world scenarios, focusing on metrics like accuracy, efficiency, and adaptability.",]
        },
        {
          role: 'AI Engineer Intern',
          period: 'May 2026 - August 2026',
          responsibilities: [
            'Introduced and developed a data agnostic rubric to evaluate RAG pipelines and Agent workflows using metrics like faithfulness, reverse retrieval, Answer quality and coherence using LLM as a judge and golden datasets.',
            'Developed a skill library for agents to automate agent workflows',
          ]
        }
      ]
    },
    'SolvusAI': {
      positions: [{
        role: 'AI/ML Engineer',
        period: 'October 2024 - April 2025',
        responsibilities: [
        'Engineered a custom agent framework for information retrieval, reducing processing time by 40%',
        'Developed preprocessing and OCR techniques to extract biomarkers from medical reports, improving analysis accuracy by 30%',
        'Developed a Machine learning based caching system using ANNOY that saved LLM costs by 20%.',
        'Designed and developed a custom LLM evaluation framework using first-principles Linear Algebra, significantly enhancing user trust in model outputs.',
        'Engineered a chunking strategy for sentiment analysis using BERT to incorporate long document analysis.',
        'Developed a search system using redis-stack facilitating < 100ms outputs.',
        'Engineered a deployment pipeline using Docker and Github actions to deploy LLM based products cutting down deployment time by 50%.',
        'Enhanced the accuracy of correcting medicine names from prescriptions by 20% through the implementation of a custom fuzzy matching algorithm.'
        ]
      }]
    },
    'Xfusion Technologies': {
      positions: [{
        role: 'Product Engineer Intern',
        period: 'April 2024 - July 2024',
        responsibilities: [
        'Streamlined the existing ML pipeline by creating a universal module for time series forecasting using PyCaret and Statsmodels.',
        'Improved the model evaluation process by incorporating the permutation importance metric into the existing workflow.'
        ]
      }]
    },
    'Open Source Contributor':{
        positions: [{
          role:'Open Source Contributor',
          period:'Lifetime',
          responsibilities:[
            'Built an OpenAPI parser for the DocsGPT organization that parses yaml files to convert API data into prompts for large language models.',
            'Engineered 4 web crawlers as part of the AllThePlaces project that scrape data from the web and organize that data that is used by businesses all over the world.'
          ]
        }]
    }
  };

  return (
    <div className="section bg-background">
      <div className="container">
        <div className="flex items-center mb-8 md:mb-12">
          <span className="text-green-500 font-mono text-lg md:text-xl mr-4">02.</span>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mr-4 md:mr-8">Experience</h2>
          <div className="flex-1 h-px bg-green-500"></div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Company list - Horizontal scroll on mobile, vertical on desktop */}
          <div className="lg:flex lg:flex-col lg:min-w-[200px]">
            {/* Mobile: Horizontal scrolling tabs */}
            <div className="flex lg:hidden overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
              <div className="flex gap-2 min-w-max">
                {Object.keys(companies).map((company) => (
                  <button
                    key={company}
                    onClick={() => setSelectedCompany(company)}
                    className={`whitespace-nowrap px-3 md:px-4 py-2 font-mono text-sm md:text-base transition-all duration-200 rounded-md border ${
                      selectedCompany === company
                        ? 'border-green-500 bg-green-500/10 text-green-500'
                        : 'border-border-color text-muted-foreground hover:border-green-500/50 hover:bg-green-500/5 hover:text-green-500'
                    }`}
                  >
                    {company}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop: Vertical tabs */}
            <div className="hidden lg:flex lg:flex-col">
              {Object.keys(companies).map((company) => (
                <button
                  key={company}
                  onClick={() => setSelectedCompany(company)}
                  className={`text-left px-4 md:px-6 py-3 md:py-4 font-mono text-sm md:text-base transition-all duration-200 border-l-2 ${
                    selectedCompany === company
                      ? 'border-green-500 bg-green-500/10 text-green-500'
                      : 'border-border-color text-muted-foreground hover:border-green-500/50 hover:bg-green-500/5 hover:text-green-500'
                  }`}
                >
                  {company}
                </button>
              ))}
            </div>
          </div>

          {/* Job details */}
          <div className="flex-1 lg:pl-8">
            <div className="space-y-8">
              {companies[selectedCompany].positions.map((position) => (
                <div key={`${position.role}-${position.period}`}>
                  <div className="mb-6">
                    <h3 className="text-xl md:text-2xl font-light mb-2 leading-tight text-foreground">
                      {position.role}{' '}
                      <span className="text-green-500">
                        {selectedCompany !== 'Open Source Contributor' && <>@ {selectedCompany}</>}
                      </span>
                    </h3>
                    <p className="text-muted-foreground font-mono text-sm md:text-base">{position.period}</p>
                  </div>

                  <div className="space-y-3 md:space-y-4">
                    {position.responsibilities.map((responsibility, index) => (
                      <div key={index} className="flex items-start gap-3 md:gap-4">
                        <div className="text-green-500 mt-1.5 md:mt-2 text-sm flex-shrink-0">▶</div>
                        <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{responsibility}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Experience;
