export default function Loading() {
    return (
        <div className="fe-loader" role="status" aria-live="polite" aria-busy="true" aria-label="Loading">
            <div className="fe-loader-mark" aria-hidden="true">
                <span className="fe-loader-ring" />
                <span className="fe-loader-core" />
            </div>
            <div className="fe-loader-bar" aria-hidden="true">
                <span />
            </div>
            <style>{`
                .fe-loader {
                    position: fixed;
                    inset: 0;
                    z-index: 9999;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 28px;
                    background: var(--color-bg-secondary, #f8fafc);
                    background-image:
                        radial-gradient(circle at 50% 45%, rgba(20, 184, 166, 0.10) 0%, transparent 45%);
                }
                .fe-loader-mark {
                    position: relative;
                    width: 64px;
                    height: 64px;
                }
                .fe-loader-ring {
                    position: absolute;
                    inset: 0;
                    border-radius: 50%;
                    border: 3px solid rgba(13, 148, 136, 0.14);
                    border-top-color: var(--color-primary, #0d9488);
                    border-right-color: var(--color-primary-light, #14b8a6);
                    animation: fe-spin 0.9s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;
                }
                .fe-loader-core {
                    position: absolute;
                    inset: 20px;
                    border-radius: 8px;
                    background: var(--color-ink, #06201f);
                    box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.12);
                    animation: fe-pulse 1.6s ease-in-out infinite;
                }
                .fe-loader-bar {
                    width: 120px;
                    height: 3px;
                    border-radius: 999px;
                    background: rgba(13, 148, 136, 0.14);
                    overflow: hidden;
                }
                .fe-loader-bar span {
                    display: block;
                    width: 40%;
                    height: 100%;
                    border-radius: inherit;
                    background: var(--color-primary, #0d9488);
                    animation: fe-slide 1.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
                }
                @keyframes fe-spin {
                    to { transform: rotate(360deg); }
                }
                @keyframes fe-pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(0.82); opacity: 0.75; }
                }
                @keyframes fe-slide {
                    from { transform: translateX(-110%); }
                    to { transform: translateX(260%); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .fe-loader-ring,
                    .fe-loader-core,
                    .fe-loader-bar span {
                        animation: none !important;
                    }
                    .fe-loader-bar span {
                        width: 100%;
                        opacity: 0.5;
                    }
                }
            `}</style>
        </div>
    );
}
