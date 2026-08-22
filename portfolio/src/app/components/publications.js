"use client"
import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';

export default function Publications() {
  const publications = [
    {
      year: "2026",
      venue: "Independent Research",
      status: "Mechanistic interpretability study",
      title: "Universal Lies",
      authors: [
        { name: "Rachit Das", bold: true },
        { name: "Aalekh Bukhariya", bold: true },
      ],
      links: [
        { label: "GitHub", icon: "external", href: "https://github.com/Exterminator11/hallucinations_arc" },
        { label: "View paper", icon: "external", href: "https://drive.google.com/file/d/15as3OdDgL8enGjfb7sfxE2mcPmcyxxk2/view?usp=sharing" },
      ],
    },
    {
      year: "2023",
      venue: "SCOPE Journal",
      status: "Scopus-indexed · pp. 1640-1649",
      title: "A Novel Approach for Zero-Day Attack Detection and Prevention",
      authors: [
        { name: "Jyoshna Bejjam", bold: false },
        { name: "Rachit Das", bold: true },
        { name: "Ankur Banerjee", bold: false },
        { name: "Srujan Landeri", bold: false },
        { name: "Mohammad Arshad Ali", bold: false },
        { name: "Nikhil Guru Venkatesh", bold: false },
      ],
      links: [
        { label: "View paper", icon: "external", href: "https://scope-journal.com/published_paper/508/A+Novel+Approach+for+Zero-Day+Attack+Detection+and+Prevention" },
      ],
    },
  ];

  return React.createElement('div', { className: 'section bg-background' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'flex items-center mb-8 md:mb-12' },
        React.createElement('span', { className: 'text-green-500 font-mono text-lg md:text-xl mr-4' }, '04.'),
        React.createElement('h2', { className: 'text-3xl md:text-4xl font-semibold text-foreground mr-4 md:mr-8' }, 'Publications'),
        React.createElement('div', { className: 'flex-1 h-px bg-green-500' })
      ),
      React.createElement('div', { className: 'flex flex-col border border-border-color rounded-xl overflow-hidden' },
        publications.map((pub, index) =>
          React.createElement('div', {
            key: index,
            className: 'group flex gap-6 px-6 py-5 bg-card-background hover:bg-hover-background transition-all duration-300 border-l-2 border-l-transparent hover:border-l-green-500',
            style: { borderTop: index !== 0 ? '1px solid rgba(255,255,255,0.07)' : 'none' }
          },
            React.createElement('div', { className: 'flex flex-col items-center gap-1 min-w-[48px] pt-1' },
              React.createElement('span', { className: 'text-green-500 font-mono text-xs font-semibold tracking-wider' }, pub.year),
              React.createElement('div', { className: 'w-2 h-2 rounded-full bg-green-500 flex-shrink-0 mt-1' }),
              React.createElement('div', { className: 'w-px flex-1 bg-green-500 opacity-30 min-h-[20px]' })
            ),
            React.createElement('div', { className: 'flex-1 min-w-0' },
              React.createElement('div', { className: 'flex flex-wrap items-center gap-2 mb-2' },
                React.createElement('span', { className: 'text-xs font-semibold font-mono text-green-500 bg-green-500/10 border border-green-500/30 rounded px-2 py-0.5 tracking-wide' }, pub.venue),
                pub.status && React.createElement('span', { className: 'text-xs font-mono text-muted-foreground border border-border-color rounded px-2 py-0.5' }, pub.status)
              ),
              React.createElement('h3', { className: 'text-base md:text-lg font-semibold text-foreground group-hover:text-green-500 transition-colors duration-300 mb-1 leading-snug' }, pub.title),
              React.createElement('p', { className: 'text-sm text-muted-foreground mb-3 leading-relaxed' },
                pub.authors.map((author, i) =>
                  React.createElement('span', { key: i },
                    author.bold
                      ? React.createElement('strong', { className: 'text-foreground font-medium' }, author.name)
                      : author.name,
                    i < pub.authors.length - 1 ? ', ' : ''
                  )
                )
              ),
              React.createElement('div', { className: 'flex flex-wrap gap-2' },
                pub.links.map((link, i) =>
                  React.createElement('a', {
                    key: i,
                    href: link.href,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'flex items-center gap-1.5 text-xs font-mono text-muted-foreground border border-border-color rounded px-2.5 py-1 hover:text-green-500 hover:border-green-500/40 transition-all duration-200'
                  },
                    link.icon === 'file'
                      ? React.createElement(FileText, { className: 'w-3 h-3' })
                      : React.createElement(ExternalLink, { className: 'w-3 h-3' }),
                    link.label
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}
