import React, { useState } from 'react';
import { ResumeSEO } from '../../seo';
import { Container } from '../../components/common/Container';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { PERSONAL_INFO } from '../../utils/constants';
import { EXPERIENCES } from '../../data/experience';
import { EDUCATION } from '../../data/education';
import { CERTIFICATIONS_DATA } from '../../data/certifications';
import { ACHIEVEMENTS_DATA } from '../../data/achievements';
import { Button } from '../../components/common/Button';
import { downloadResume } from '../../utils/helpers';
import {
  FaDownload,
  FaExternalLinkAlt,
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaAward,
  FaCrown,
  FaFilePdf,
} from 'react-icons/fa';

export const Resume = () => {
  const [viewMode, setViewMode] = useState('both'); // 'pdf' | 'interactive' | 'both'
  const leadershipAchievements = ACHIEVEMENTS_DATA.filter((a) => a.featured);
  const technicalAchievements = ACHIEVEMENTS_DATA.filter((a) => !a.featured);

  return (
    <>
      <ResumeSEO />
      <Section className="pt-32 pb-20">
        <Container size="md">
          <SectionTitle
            badge="Curriculum Vitae"
            title="RESUME"
            subtitle="Official curriculum vitae, engineering experience, academic credentials, and verified certifications."
          />

          {/* Top Action & Mode Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-zinc-950/75 backdrop-blur-xl border border-white/12 rounded-2xl p-4">
            <div className="flex items-center gap-2">
              {[
                { id: 'both', label: 'Split / Full View' },
                { id: 'pdf', label: 'PDF Document' },
                { id: 'interactive', label: 'Web Dossier' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                    viewMode === tab.id
                      ? 'bg-zinc-100 text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white border border-white/10 bg-white/[0.03]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/10 text-xs font-mono text-zinc-200 transition-colors"
              >
                <FaExternalLinkAlt className="text-[10px]" />
                <span>Open PDF</span>
              </a>
              <Button
                variant="primary"
                size="sm"
                icon={FaDownload}
                onClick={downloadResume}
              >
                Download PDF
              </Button>
            </div>
          </div>

          {/* Embedded Official PDF Viewer */}
          {(viewMode === 'pdf' || viewMode === 'both') && (
            <div className="mb-10 rounded-3xl overflow-hidden border border-white/15 bg-zinc-950/85 backdrop-blur-xl shadow-2xl">
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-300">
                  <FaFilePdf className="text-zinc-100" />
                  <span>Appala_Lohith_Venkata_Guptha_Resume.pdf</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">2 Pages</span>
              </div>
              <iframe
                src={`${PERSONAL_INFO.resumeUrl}#view=FitH`}
                title="Appala Lohith Venkata Guptha Resume PDF"
                className="w-full h-[78vh] min-h-[620px] bg-zinc-900"
              />
            </div>
          )}

          {/* Structured Web Dossier */}
          {(viewMode === 'interactive' || viewMode === 'both') && (
            <div className="bg-zinc-950/80 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/12 space-y-9 shadow-2xl">
              {/* Resume Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-100 tracking-tight">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-sm font-mono text-zinc-300 mt-1">
                    {PERSONAL_INFO.title}
                  </p>
                  <p className="text-xs font-mono text-zinc-500 mt-1.5">
                    {PERSONAL_INFO.email} • {PERSONAL_INFO.phone} • {PERSONAL_INFO.location}
                  </p>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  icon={FaDownload}
                  onClick={downloadResume}
                >
                  Download PDF
                </Button>
              </div>

              {/* Professional Summary */}
              <div className="space-y-2.5">
                <h2 className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500">
                  Professional Summary
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <h2 className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500 flex items-center gap-2">
                  <FaBriefcase className="text-zinc-300" />
                  <span>Experience</span>
                </h2>

                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="bg-white/[0.02] p-5 rounded-2xl border border-white/10 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-base font-bold text-zinc-100">
                              {exp.company}
                            </h3>
                            {exp.liveUrl && (
                              <a
                                href={exp.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 text-zinc-950 font-semibold hover:bg-white transition-colors"
                              >
                                <span>{exp.linkLabel || 'Live Site'}</span>
                                <FaExternalLinkAlt className="text-[9px]" />
                              </a>
                            )}
                          </div>
                          <span className="text-xs font-mono text-zinc-400">
                            {exp.role} • {exp.location}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-zinc-400 flex-shrink-0">
                          {exp.duration}
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                        {exp.achievements.map((ach, i) => (
                          <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2 flex-shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <h2 className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500 flex items-center gap-2">
                  <FaGraduationCap className="text-zinc-300" />
                  <span>Education</span>
                </h2>

                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="bg-white/[0.02] p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <h3 className="text-sm font-bold text-zinc-100">
                          {edu.degree} — {edu.field}
                        </h3>
                        <span className="text-xs font-mono text-zinc-400">
                          {edu.institution}
                        </span>
                      </div>
                      <div className="sm:text-right">
                        <span className="text-xs font-mono text-zinc-100 font-bold block">
                          {edu.grade}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500">
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-4">
                <h2 className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500 flex items-center gap-2">
                  <FaCertificate className="text-zinc-300" />
                  <span>Certifications</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CERTIFICATIONS_DATA.map((cert) => (
                    <div
                      key={cert.id}
                      className="bg-white/[0.02] p-3.5 rounded-2xl border border-white/10 flex items-center justify-between gap-2"
                    >
                      <div>
                        <h3 className="text-xs font-bold text-zinc-100">{cert.title}</h3>
                        <span className="text-[11px] font-mono text-zinc-400 block">
                          {cert.issuer}
                        </span>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-mono text-zinc-200 underline underline-offset-4 hover:text-white flex-shrink-0"
                        >
                          Verify
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership & Achievements */}
              {(leadershipAchievements.length > 0 || technicalAchievements.length > 0) && (
                <div className="space-y-4">
                  <h2 className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500 flex items-center gap-2">
                    <FaCrown className="text-zinc-300" />
                    <span>Leadership &amp; Achievements</span>
                  </h2>

                  <div className="space-y-3">
                    {[...leadershipAchievements, ...technicalAchievements].map((ach) => (
                      <div
                        key={ach.id}
                        className="bg-white/[0.02] p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                      >
                        <div className="space-y-1 pr-4">
                          <div className="flex items-center gap-2">
                            <FaAward className="text-zinc-300 text-xs flex-shrink-0" />
                            <h3 className="text-sm font-bold text-zinc-100">{ach.title}</h3>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed">
                            {ach.description}
                          </p>
                        </div>
                        {ach.period && (
                          <span className="text-[11px] font-mono text-zinc-400 flex-shrink-0">
                            {ach.period}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};

export default Resume;
