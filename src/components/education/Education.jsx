import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaPaperPlane } from 'react-icons/fa';
import EducationTimeline from './EducationTimeline';
import EDUCATION_DATA, { EDUCATION_HEADER } from './educationData';
import { Certifications } from '../certifications';
import { Achievements } from '../achievements';
import { Section } from '../common/Section';
import { Container } from '../common/Container';
import { SectionTitle } from '../common/SectionTitle';
import { Button } from '../common/Button';
import { scrollToElement, downloadResume } from '../../utils/helpers';

export const Education = () => {
  return (
    <Section id="education">
      <Container>
        {/* 1. Academic Education Section */}
        <div className="mb-16">
          <SectionTitle
            badge="05 // Academics & Credentials"
            title="EDUCATION"
            subtitle={EDUCATION_HEADER.subtitle}
          />
          <EducationTimeline educationList={EDUCATION_DATA} />
        </div>

        {/* 2. Certifications Section */}
        <div className="mb-16">
          <Certifications />
        </div>

        {/* 3. Achievements Section */}
        <div className="mb-16">
          <Achievements />
        </div>

        {/* 4. Resume CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-zinc-950/80 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-white/12 text-center space-y-4 shadow-2xl max-w-3xl mx-auto"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-100">
            Ready to review the full dossier?
          </h3>
          <p className="text-sm text-zinc-400 max-w-lg mx-auto leading-relaxed">
            Download my curriculum vitae or reach out directly to discuss software engineering opportunities.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="lg"
              icon={FaDownload}
              onClick={downloadResume}
            >
              Download Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={FaPaperPlane}
              onClick={() => scrollToElement('contact')}
            >
              Contact Me
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default Education;
