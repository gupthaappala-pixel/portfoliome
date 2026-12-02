import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { PERSONAL_INFO } from '../../utils/constants';
import { SectionTitle } from '../common/SectionTitle';
import { SocialLinks } from '../common/SocialLinks';
import { ContactForm } from './ContactForm';

export const Contact = () => {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL_INFO.email}`;

  const contactDetails = [
    {
      icon: SiGmail,
      title: 'Direct Email',
      value: PERSONAL_INFO.email,
      link: gmailUrl,
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      value: 'Chat directly on WhatsApp',
      link: whatsappUrl,
    },
    {
      icon: FaPhoneAlt,
      title: 'Phone',
      value: PERSONAL_INFO.phone,
      link: `tel:${PERSONAL_INFO.phone}`,
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: PERSONAL_INFO.location,
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="06 // Initiate Transmission"
          title={"LET'S WORK\nTOGETHER"}
          subtitle="Have a full-time engineering role, architecture challenge, or collaboration in mind? Drop a message below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          {/* Contact Details Card (3d-portfolio contact.tsx glass panel) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-3xl bg-zinc-950/75 backdrop-blur-xl border border-white/12 p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Contact Form
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Please contact me directly at{' '}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-zinc-100 underline underline-offset-4 hover:text-white font-mono"
                  >
                    {PERSONAL_INFO.email.replace('@', '(at)')}
                  </a>{' '}
                  or drop your info through the form.
                </p>
              </div>

              {/* Status Badge */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-zinc-100 font-bold text-sm flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <span className="font-mono tracking-tight">{PERSONAL_INFO.name}</span>
              </div>

              <div className="space-y-4">
                {contactDetails.map((detail, idx) => {
                  const Icon = detail.icon;
                  return (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-200 text-lg flex-shrink-0">
                        <Icon />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] block">
                          {detail.title}
                        </span>
                        {detail.link ? (
                          <a
                            href={detail.link}
                            target={detail.link.startsWith('http') ? '_blank' : undefined}
                            rel={detail.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-zinc-100 hover:text-white font-medium text-sm transition-colors truncate block"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <span className="text-zinc-200 font-medium text-sm block">
                            {detail.value}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] block">
                  Social Channels
                </span>
                <SocialLinks />
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-zinc-950/75 backdrop-blur-xl border border-white/12 p-7 sm:p-8 shadow-2xl">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
