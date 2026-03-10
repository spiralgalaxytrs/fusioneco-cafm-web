export default function Loading() {
    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fafbfc',
            zIndex: 9999,
        }}>
            <div className="cube-loader">
                <div className="cube-wrapper">
                    <span className="cube-span shadow"></span>
                    <span className="cube-span face"></span>
                    <span className="cube-span back"></span>
                    <span className="cube-span left"></span>
                    <span className="cube-span right"></span>
                    <span className="cube-span top"></span>
                </div>
            </div>
            <style>{`
                .cube-loader {
                    width: 75px;
                    height: 75px;
                    perspective: 600px;
                }
                .cube-wrapper {
                    width: 100%;
                    height: 100%;
                    position: relative;
                    transform-style: preserve-3d;
                    animation: rotation 2.5s infinite linear;
                }
                .cube-span {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background: rgba(13, 148, 136, 0.1);
                    border: 2px solid var(--color-primary);
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .cube-span.face { transform: rotateY(0deg) translateZ(37.5px); }
                .cube-span.back { transform: rotateY(180deg) translateZ(37.5px); }
                .cube-span.left { transform: rotateY(-90deg) translateZ(37.5px); }
                .cube-span.right { transform: rotateY(90deg) translateZ(37.5px); }
                .cube-span.top { transform: rotateX(90deg) translateZ(37.5px); }
                .cube-span.shadow {
                    background: rgba(13, 148, 136, 0.2);
                    border: none;
                    filter: blur(20px);
                    transform: rotateX(-90deg) translateZ(60px);
                }
                @keyframes rotation {
                    from { transform: rotateY(0deg) rotateX(15deg) rotateZ(15deg); }
                    to { transform: rotateY(360deg) rotateX(15deg) rotateZ(15deg); }
                }
            `}</style>
        </div>
    );
}
