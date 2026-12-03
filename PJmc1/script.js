/**
 * Master Application Architecture Control Engine
 */
document.addEventListener('DOMContentLoaded', () => {
    MinecraftInfoEngine.init();
});

const MinecraftInfoEngine = {
    init() {
        console.log("Minecraft Info Central Control Engine Operational.");
        this.initAudioNodeSynthesizer();
        this.registerGlobalDelegationHub();
    },

    /**
     * PROCEDURAL AUDIO SYNTHESIZER
     * Generates native chiptune audio signals inside code on clicks without delay.
     */
    initAudioNodeSynthesizer() {
        this.audioCtx = null;
        
        this.triggerClickAudioNode = () => {
            try {
                if (!this.audioCtx) {
                    this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                
                if (this.audioCtx.state === 'suspended') {
                    this.audioCtx.resume();
                }

                const oscillator = this.audioCtx.createOscillator();
                const gainNode = this.audioCtx.createGain();

                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(150, this.audioCtx.currentTime);
                oscillator.frequency.linearRampToValueAtTime(90, this.audioCtx.currentTime + 0.07);

                gainNode.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.07);

                oscillator.connect(gainNode);
                gainNode.connect(this.audioCtx.destination);

                oscillator.start();
                oscillator.stop(this.audioCtx.currentTime + 0.07);
            } catch (err) {
                console.warn("Audio Context pipeline blocked or unsupported:", err);
            }
        };
    },

    /**
     * DELEGATION CAPTURE HUB
     */
    registerGlobalDelegationHub() {
        document.body.addEventListener('click', (event) => {
            const clickTarget = event.target;

            if (clickTarget.closest('nav a')) {
                this.triggerClickAudioNode();
            }

            // Launch the fixed centered modal banner when clicking your Green CTA
            if (clickTarget.id === 'notifyTrigger') {
                this.triggerClickAudioNode();
                this.toggleAlertToastBanner();
            }

            const matchedCard = clickTarget.closest('.content-card[data-stat]');
            if (matchedCard) {
                this.triggerClickAudioNode();
                this.processDynamicTextInjection(matchedCard);
            }
        });
    },

    /**
     * Toggles the popup layout block display state seamlessly
     */
    toggleAlertToastBanner() {
        const toastElement = document.getElementById('toastAlert');
        if (!toastElement) return;

        // Inject class token targets smoothly into the viewport template container
        toastElement.classList.add('active');
        
        if (this.toastTimerCache) clearTimeout(this.toastTimerCache);
        this.toastTimerCache = setTimeout(() => {
            toastElement.classList.remove('active');
        }, 4000);
    },

    processDynamicTextInjection(cardElement) {
        const dataOutputNode = document.getElementById('statOutput');
        if (!dataOutputNode) return;

        const rawDataString = cardElement.getAttribute('data-stat');
        dataOutputNode.style.opacity = '0';
        
        setTimeout(() => {
            dataOutputNode.innerText = rawDataString;
            dataOutputNode.style.opacity = '1';
            dataOutputNode.style.color = '#55FF55';
            setTimeout(() => {
                dataOutputNode.style.color = '#ffffff';
            }, 400);
        }, 150);
    }
};
