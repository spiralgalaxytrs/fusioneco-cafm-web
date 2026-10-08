'use client';

import { useState, useEffect, useRef } from 'react';
import { Link } from '@/i18n/routing';
import { IconMessageCircle, IconX, IconArrowRight, IconCheckCircle } from './Icons';
import { getIcon } from '@/utils/iconMap';
import styles from './LeadChat.module.css';

type ChatStep = 'welcome' | 'contact' | 'thankyou';

const REQUIREMENT_OPTIONS = [
    { label: 'CAFM & Maintenance', icon: 'wrench' },
    { label: 'IoT Energy Monitoring', icon: 'zap' },
    { label: 'Asset Management', icon: 'package' },
    { label: 'Vendor Management', icon: 'users' },
    { label: 'Camera Monitoring', icon: 'camera' },
    { label: 'Smart Building', icon: 'building' },
    { label: 'Full Platform Demo', icon: 'layers' },
    { label: 'Other', icon: 'message' },
];

export default function LeadChat() {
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
                <div className={styles.chatWindow} role="dialog" aria-label="FusionEco chat">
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
                        <button type="button" className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close chat">
                            <IconX size={18} />
                        </button>
                    </div>

                    {/* Step 1: Welcome + Requirement Selection */}
                    {step === 'welcome' && (
                        <div className={styles.welcomeScreen}>
                            <div className={styles.welcomeContent}>
                                <h3 className={styles.welcomeTitle}>What can we help you with?</h3>
                                <p className={styles.welcomeSubtitle}>Pick what you&apos;re interested in — we&apos;ll connect you with the right team.</p>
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
                                        <span className={styles.requirementLabel}>{opt.label}</span>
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
                                <button type="button" className={styles.backBtn} onClick={handleBack} aria-label="Go back">
                                    ← Back
                                </button>
                                <div className={styles.selectedBadge}>{selectedRequirement}</div>
                            </div>
                            <div className={styles.contactContent}>
                                <h3 className={styles.contactTitle}>Almost there!</h3>
                                <p className={styles.contactSubtitle}>
                                    Share your details and our team will reach out with a personalized demo for <strong>{selectedRequirement}</strong>.
                                </p>
                                <form className={styles.contactForm} onSubmit={handleSubmit} ref={formRef}>
                                    <div className={styles.formField}>
                                        <input
                                            type="text"
                                            placeholder="Your name"
                                            value={formData.name}
                                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                            required
                                            autoFocus
                                            aria-label="Your name"
                                            className={styles.formInput}
                                        />
                                    </div>
                                    <div className={styles.formField}>
                                        <input
                                            type="email"
                                            placeholder="Work email"
                                            value={formData.email}
                                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                            required
                                            aria-label="Work email"
                                            className={styles.formInput}
                                        />
                                    </div>
                                    <div className={styles.formField}>
                                        <input
                                            type="tel"
                                            placeholder="Phone / WhatsApp (optional)"
                                            value={formData.phone}
                                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                            aria-label="Phone / WhatsApp (optional)"
                                            className={styles.formInput}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className={styles.submitBtn}
                                        disabled={isSubmitting || !formData.name.trim() || !formData.email.trim()}
                                    >
                                        {isSubmitting ? 'Sending...' : 'Get My Demo'}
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
                                <h3 className={styles.thankYouTitle}>You&apos;re all set!</h3>
                                <p className={styles.thankYouSubtitle}>
                                    Our team will reach out within 24 hours with a personalized <strong>{selectedRequirement}</strong> demo.
                                </p>
                                <div className={styles.thankYouActions}>
                                    <Link href="/book-demo" className={styles.thankYouBtn}>
                                        Book a specific time slot
                                        <IconArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Powered by */}
                    <div className={styles.poweredBy}>
                        Powered by <strong>FusionEco</strong>
                    </div>
                </div>
            )}

            {/* Float Button / Bubble */}
            {!isOpen && (
                <div className={styles.floatWrapper}>
                    {showBubble && (
                        <div className={styles.chatBubble} onClick={handleOpen}>
                            <p>Need help choosing the right CAFM solution?</p>
                            <button type="button" className={styles.bubbleCta}>Chat with us →</button>
                        </div>
                    )}
                    <button type="button" className={styles.floatBtn} onClick={handleOpen} aria-label="Open chat" id="lead-chat-trigger">
                        <IconMessageCircle size={24} color="#fff" />
                    </button>
                </div>
            )}
        </div>
    );
}
