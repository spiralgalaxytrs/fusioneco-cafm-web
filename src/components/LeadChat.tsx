'use client';

import { useState, useEffect, useRef } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { IconMessageCircle, IconX, IconArrowRight, IconCheckCircle } from './Icons';
import { getIcon } from '@/utils/iconMap';
import styles from './LeadChat.module.css';

type ChatStep = 'welcome' | 'contact' | 'thankyou';

const REQUIREMENT_OPTIONS = [
    { label: 'CAFM & Maintenance', key: 'req_cafm', icon: 'wrench' },
    { label: 'IoT Energy Monitoring', key: 'req_energy', icon: 'zap' },
    { label: 'Asset Management', key: 'req_asset', icon: 'package' },
    { label: 'Vendor Management', key: 'req_vendor', icon: 'users' },
    { label: 'Camera Monitoring', key: 'req_camera', icon: 'camera' },
    { label: 'Smart Building', key: 'req_smart', icon: 'building' },
    { label: 'Full Platform Demo', key: 'req_full', icon: 'layers' },
    { label: 'Other', key: 'req_other', icon: 'message' },
];

export default function LeadChat() {
    const t = useTranslations('chrome');
    const [isOpen, setIsOpen] = useState(false);
    const [showBubble, setShowBubble] = useState(false);
    const [step, setStep] = useState<ChatStep>('welcome');
    const [selectedRequirement, setSelectedRequirement] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => setShowBubble(true), 15000);
        return () => clearTimeout(timer);
    }, []);

    const handleOpen = () => {
        setIsOpen(true);
        setShowBubble(false);
    };

    const handleRequirementSelect = (label: string) => {
        setSelectedRequirement(label);
        setStep('contact');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim()) return;
        setIsSubmitting(true);

        setTimeout(() => {
            setIsSubmitting(false);
            setStep('thankyou');
            console.log('Lead captured:', { ...formData, requirement: selectedRequirement });
        }, 800);
    };

    const handleBack = () => {
        setStep('welcome');
        setSelectedRequirement('');
    };

    if (!showBubble && !isOpen) return null;

    return (
        <div className={styles.chatContainer}>
            {isOpen && (
                <div className={styles.chatWindow} role="dialog" aria-label={t('chatLabel')}>
                    {/* Header */}
                    <div className={styles.chatHeader}>
                        <div className={styles.chatHeaderInfo}>
                            <div className={styles.chatAvatarGroup}>
                                <div className={styles.chatAvatar} aria-hidden="true">
                                    <IconMessageCircle size={16} color="#fff" />
                                </div>
                                <div className={styles.chatAvatarStatus} aria-hidden="true" />
                            </div>
                            <div>
                                <div className={styles.chatName}>FusionEco</div>
                                <div className={styles.chatStatus}>
                                    <span className={styles.statusDot} aria-hidden="true" />
                                    Online now
                                </div>
                            </div>
                        </div>
                        <button type="button" className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label={t('closeChat')}>
                            <IconX size={18} />
                        </button>
                    </div>

                    {/* Step 1: Welcome + Requirement Selection */}
                    {step === 'welcome' && (
                        <div className={styles.welcomeScreen}>
                            <div className={styles.welcomeContent}>
                                <h3 className={styles.welcomeTitle}>{t('chatWelcome')}</h3>
                                <p className={styles.welcomeSubtitle}>{t('chatWelcomeSub')}</p>
                            </div>
                            <div className={styles.requirementGrid}>
                                {REQUIREMENT_OPTIONS.map((opt) => (
                                    <button
                                        type="button"
                                        key={opt.label}
                                        className={styles.requirementBtn}
                                        onClick={() => handleRequirementSelect(opt.label)}
                                    >
                                        <span className={styles.requirementIcon} aria-hidden="true">{getIcon(opt.icon, 18)}</span>
                                        <span className={styles.requirementLabel}>{t(opt.key as 'req_other')}</span>
                                    </button>
                                ))}
                            </div>
                            <div className={styles.welcomeFooter}>
                                <span className={styles.replyDot} aria-hidden="true" />
                                We typically respond in a few minutes
                            </div>
                        </div>
                    )}

                    {/* Step 2: Contact Form */}
                    {step === 'contact' && (
                        <div className={styles.contactScreen}>
                            <div className={styles.contactHeader}>
                                <button type="button" className={styles.backBtn} onClick={handleBack} aria-label={t('goBack')}>
                                    ← Back
                                </button>
                                <div className={styles.selectedBadge}>{selectedRequirement}</div>
                            </div>
                            <div className={styles.contactContent}>
                                <h3 className={styles.contactTitle}>{t('almostThere')}</h3>
                                <p className={styles.contactSubtitle}>
                                    Share your details and our team will reach out with a personalized demo for <strong>{selectedRequirement}</strong>.
                                </p>
                                <form className={styles.contactForm} onSubmit={handleSubmit} ref={formRef}>
                                    <div className={styles.formField}>
                                        <input
                                            type="text"
                                            placeholder={t('yourName')}
                                            value={formData.name}
                                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                            required
                                            autoFocus
                                            aria-label={t('yourName')}
                                            className={styles.formInput}
                                        />
                                    </div>
                                    <div className={styles.formField}>
                                        <input
                                            type="email"
                                            placeholder={t('workEmail')}
                                            value={formData.email}
                                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                            required
                                            aria-label={t('workEmail')}
                                            className={styles.formInput}
                                        />
                                    </div>
                                    <div className={styles.formField}>
                                        <input
                                            type="tel"
                                            placeholder={t('phoneOptional')}
                                            value={formData.phone}
                                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                            aria-label={t('phoneOptional')}
                                            className={styles.formInput}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className={styles.submitBtn}
                                        disabled={isSubmitting || !formData.name.trim() || !formData.email.trim()}
                                    >
                                        {isSubmitting ? t('sending') : t('getMyDemo')}
                                        {!isSubmitting && <IconArrowRight size={16} />}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Thank You */}
                    {step === 'thankyou' && (
                        <div className={styles.thankYouScreen}>
                            <div className={styles.thankYouContent}>
                                <div className={styles.thankYouEmoji} aria-hidden="true"><IconCheckCircle size={40} /></div>
                                <h3 className={styles.thankYouTitle}>{t('allSet')}</h3>
                                <p className={styles.thankYouSubtitle}>
                                    {t('thankYou', { requirement: t((REQUIREMENT_OPTIONS.find((o) => o.label === selectedRequirement)?.key ?? 'req_other') as 'req_other') })}
                                </p>
                                <div className={styles.thankYouActions}>
                                    <Link href="/book-demo" className={styles.thankYouBtn}>
                                        {t('bookSlot')}
                                        <IconArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Powered by */}
                    <div className={styles.poweredBy}>
                        {t('poweredBy')} <strong>FusionEco</strong>
                    </div>
                </div>
            )}

            {/* Float Button / Bubble */}
            {!isOpen && (
                <div className={styles.floatWrapper}>
                    {showBubble && (
                        <div className={styles.chatBubble} onClick={handleOpen}>
                            <p>{t('chatBubble')}</p>
                            <button type="button" className={styles.bubbleCta}>{t('chatWithUs')}</button>
                        </div>
                    )}
                    <button type="button" className={styles.floatBtn} onClick={handleOpen} aria-label={t('openChat')} id="lead-chat-trigger">
                        <IconMessageCircle size={24} color="#fff" />
                    </button>
                </div>
            )}
        </div>
    );
}
