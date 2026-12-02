import React, { useState, useMemo } from 'react';
import CategoryTabs from './CategoryTabs';
import SkillGrid from './SkillGrid';
import StrengthCard from './StrengthCard';
import LearningCard from './LearningCard';
import { SKILLS_LIST, CORE_STRENGTHS } from '../../data/skills';
import { Section } from '../common/Section';
import { Container } from '../common/Container';
import { SectionTitle } from '../common/SectionTitle';

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS_LIST;
    return SKILLS_LIST.filter(
      (s) => s.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  return (
    <Section id="skills">
      <Container>
        <SectionTitle
          badge="01 // Tech Stack"
          title="SKILLS"
          subtitle="(hint: hover any tile for its radial aura — or press keys on the 3D hero deck)"
        />

        {/* Category Tabs */}
        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Skills Grid */}
        <SkillGrid skills={filteredSkills} />

        {/* Core Strengths Section */}
        <div className="mt-16 space-y-5">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-500 text-center">
            Engineering Principles &amp; Core Capabilities
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
            {CORE_STRENGTHS.map((strength, idx) => (
              <StrengthCard key={strength} title={strength} index={idx} />
            ))}
          </div>
        </div>

        {/* Currently Learning Section */}
        <LearningCard />
      </Container>
    </Section>
  );
};

export default Skills;
