import React, { useState, useContext, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

/* ─── Particle canvas ─────────────────────────────────────────────────────── */
const ParticleCanvas = () => {
    const ref = useRef(null);
    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas.getContext('2d');
        let animId;
        const W = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        W();
        window.addEventListener('resize', W);

        // Particles: mix of dots + DNA strand nodes
        const N = 60;
        const pts = Array.from({ length: N }, (_, i) => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.8 + 0.4,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.5 + 0.2,
            type: i % 7 === 0 ? 'dna' : 'dot',
            phase: Math.random() * Math.PI * 2,
        }));

        // Heartbeat line state
        let hbOffset = 0;

        const drawHeartbeat = () => {
            const y0 = canvas.height * 0.72;
            ctx.save();
            ctx.globalAlpha = 0.18;
            ctx.strokeStyle = '#00e5ff';
            ctx.lineWidth = 1.5;
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            const steps = 400;
            for (let i = 0; i < steps; i++) {
                const x = (i / steps) * canvas.width;
                const t = ((i + hbOffset) / steps) * Math.PI * 8;
                let yOff = Math.sin(t) * 4;
                // QRS spike every ~60px
                const mod = (i + Math.floor(hbOffset)) % 60;
                if (mod === 0) yOff = -30;
                else if (mod === 2) yOff = 15;
                else if (mod === 4) yOff = -8;
                const y = y0 + yOff;
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.restore();
        };

        const drawDNA = (p, t) => {
            ctx.save();
            ctx.globalAlpha = p.alpha * 0.7;
            const len = 28, gap = 6;
            ctx.strokeStyle = '#00b4d8';
            ctx.lineWidth = 0.8;
            for (let i = 0; i < 5; i++) {
                const dy = i * gap - len / 2;
                const s1x = p.x + Math.sin(t + i * 0.8) * 8;
                const s2x = p.x - Math.sin(t + i * 0.8) * 8;
                ctx.beginPath();
                ctx.moveTo(s1x, p.y + dy);
                ctx.lineTo(s2x, p.y + dy);
                ctx.stroke();
                // Nodes
                ctx.beginPath();
                ctx.arc(s1x, p.y + dy, 1.2, 0, Math.PI * 2);
                ctx.fillStyle = '#48cae4';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(s2x, p.y + dy, 1.2, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        };

        const tick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            hbOffset = (hbOffset + 0.6) % canvas.width;
            drawHeartbeat();
            const t = Date.now() / 1200;

            pts.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                if (p.type === 'dna') {
                    drawDNA(p, t + p.phase);
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0,229,255,${p.alpha})`;
                    ctx.shadowColor = '#00e5ff';
                    ctx.shadowBlur = 6;
                    ctx.fill();
                }
            });

            // Connection lines between close dots
            for (let i = 0; i < pts.length; i++) {
                for (let j = i + 1; j < pts.length; j++) {
                    const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(pts[i].x, pts[i].y);
                        ctx.lineTo(pts[j].x, pts[j].y);
                        ctx.strokeStyle = `rgba(0,180,216,${0.12 * (1 - dist / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animId = requestAnimationFrame(tick);
        };
        tick();
        return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', W); };
    }, []);
    return <canvas ref={ref} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

/* ─── Floating label input ────────────────────────────────────────────────── */
const GlowInput = ({ id, label, type = 'text', value, onChange, icon }) => {
    const [focused, setFocused] = useState(false);
    const active = focused || value.length > 0;
    return (
        <div className="relative group">
            <div className={`absolute left-3 transition-all duration-300 pointer-events-none z-10 ${active ? 'top-1.5 text-[10px] text-cyan-400 font-semibold tracking-widest uppercase' : 'top-4 text-sm text-slate-400'}`}>
                {label}
            </div>
            <div className="absolute right-3 top-4 text-slate-500 text-sm">{icon}</div>
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                autoComplete="off"
                className={`w-full pt-6 pb-2 px-3 bg-white/5 border rounded-xl text-white text-sm outline-none transition-all duration-300 ${
                    focused
                        ? 'border-cyan-400 shadow-[0_0_0_2px_rgba(0,229,255,0.15),0_0_20px_rgba(0,229,255,0.08)]'
                        : 'border-white/10 hover:border-white/20'
                }`}
            />
        </div>
    );
};

/* ─── Ripple button ────────────────────────────────────────────────────────── */
const PulseButton = ({ children, onClick, type = 'button', loading }) => {
    const [ripples, setRipples] = useState([]);
    const handleClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const r = { id: Date.now(), x: e.clientX - rect.left, y: e.clientY - rect.top };
        setRipples(prev => [...prev, r]);
        setTimeout(() => setRipples(prev => prev.filter(ri => ri.id !== r.id)), 700);
        onClick && onClick(e);
    };
    return (
        <button
            type={type}
            onClick={handleClick}
            disabled={loading}
            className="relative w-full overflow-hidden py-3.5 rounded-xl font-bold text-sm tracking-widest uppercase text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            style={{
                background: 'linear-gradient(135deg, #0077b6, #00b4d8, #06d6a0)',
                backgroundSize: '200% 200%',
                animation: 'gradShift 3s ease infinite',
                boxShadow: '0 0 24px rgba(0,180,216,0.35), 0 4px 20px rgba(0,0,0,0.4)',
            }}
        >
            {ripples.map(r => (
                <span key={r.id} className="absolute rounded-full bg-white/30 animate-ripple pointer-events-none"
                    style={{ left: r.x - 10, top: r.y - 10, width: 20, height: 20 }} />
            ))}
            {loading ? (
                <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="40 20" />
                    </svg>
                    Processing…
                </span>
            ) : children}
        </button>
    );
};

/* ─── Main Auth Page ──────────────────────────────────────────────────────── */
const AuthPage = ({ initialMode = 'login' }) => {
    const [mode, setMode] = useState(initialMode); // 'login' | 'register'
    const [flipping, setFlipping] = useState(false);
    const [loading, setLoading] = useState(false);
    const [shake, setShake] = useState(false);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    // Form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('patient');
    const [showPass, setShowPass] = useState(false);

    const { login, register, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const cardRef = useRef(null);

    useEffect(() => {
        if (user) navigate(user.role === 'patient' ? '/patient-dashboard' : '/dashboard', { replace: true });
    }, [user, navigate]);

    // 3D tilt on mouse move
    const handleMouseMove = useCallback((e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        setTilt({ x: dy * -8, y: dx * 8 });
    }, []);
    const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 600);
    };

    const switchMode = () => {
        setFlipping(true);
        setTimeout(() => {
            setMode(m => m === 'login' ? 'register' : 'login');
            setName(''); setEmail(''); setPassword(''); setConfirmPassword('');
        }, 300);
        setTimeout(() => setFlipping(false), 650);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) { toast.error('Please fill in all fields'); triggerShake(); return; }
        setLoading(true);
        const res = await login(email, password);
        setLoading(false);
        if (res.success) {
            toast.success('Welcome back! 👋');
            navigate(res.role === 'patient' ? '/patient-dashboard' : '/dashboard');
        } else {
            toast.error(res.message || 'Login failed');
            triggerShake();
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!name || !email || !password) { toast.error('All fields are required'); triggerShake(); return; }
        if (password !== confirmPassword) { toast.error('Passwords do not match'); triggerShake(); return; }
        setLoading(true);
        const res = await register(name, email, password, role);
        setLoading(false);
        if (res.success) {
            toast.success('Account created! 🎉');
            navigate(res.role === 'patient' ? '/patient-dashboard' : '/dashboard');
        } else {
            toast.error(res.message || 'Registration failed');
            triggerShake();
        }
    };

    return (
        <>
            {/* Global keyframes injected via style tag */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
                @keyframes gradShift { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
                @keyframes ripple { to { transform: scale(18); opacity: 0; } }
                @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
                @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
                @keyframes pulseGlow { 0%,100%{box-shadow:0 0 20px rgba(0,180,216,0.3)} 50%{box-shadow:0 0 40px rgba(0,229,255,0.5)} }
                @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
                @keyframes orbFloat1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(40px,-60px) scale(1.1)} 66%{transform:translate(-30px,30px) scale(0.95)} }
                @keyframes orbFloat2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-50px,40px) scale(1.08)} 66%{transform:translate(30px,-40px) scale(0.92)} }
                .animate-ripple { animation: ripple 0.7s ease forwards; }
                .animate-floatY { animation: floatY 4s ease-in-out infinite; }
                .card-shake { animation: shake 0.55s ease; }
                .card-flip { transform: rotateY(90deg) !important; transition: transform 0.3s ease !important; }
                .card-unflip { transform: rotateY(0deg) !important; transition: transform 0.32s ease !important; }
                input:-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(10,15,30,0.9) inset !important; -webkit-text-fill-color: white !important; }
            `}</style>

            {/* Dark medical-tech background */}
            <div className="fixed inset-0 z-0" style={{ background: 'linear-gradient(135deg, #020818 0%, #050d20 40%, #071428 70%, #030b18 100%)' }} />

            {/* Ambient orbs */}
            <div className="fixed z-0 w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[100px]"
                style={{ background: 'radial-gradient(circle, #0077b6, transparent)', top: '-100px', left: '-100px', animation: 'orbFloat1 18s ease-in-out infinite' }} />
            <div className="fixed z-0 w-[400px] h-[400px] rounded-full opacity-[0.06] blur-[80px]"
                style={{ background: 'radial-gradient(circle, #06d6a0, transparent)', bottom: '-80px', right: '-80px', animation: 'orbFloat2 22s ease-in-out infinite' }} />

            {/* Scanline effect */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.025]">
                <div style={{ width: '100%', height: '2px', background: 'linear-gradient(90deg,transparent,#00e5ff,transparent)', animation: 'scanline 8s linear infinite' }} />
            </div>

            {/* Particle canvas */}
            <ParticleCanvas />

            {/* Center wrapper */}
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4 font-[Inter,sans-serif]"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* Floating brand badge above card */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 animate-floatY select-none">
                    <div className="relative">
                        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                            <rect width="36" height="36" rx="10" fill="url(#lg1)" />
                            <defs><linearGradient id="lg1" x1="0" y1="0" x2="36" y2="36"><stop stopColor="#0077b6" /><stop offset="1" stopColor="#06d6a0" /></linearGradient></defs>
                            <path d="M10 18h3l2-5 3 10 2-8 2 3h4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="absolute -inset-1 rounded-xl bg-cyan-400/20 blur animate-pulse" />
                    </div>
                    <span className="text-white font-black text-xl tracking-tight">Medi<span className="text-cyan-400">Predicta</span></span>
                </div>

                {/* Glassmorphic card */}
                <div
                    ref={cardRef}
                    className={`w-full max-w-md mt-16 ${shake ? 'card-shake' : ''} ${flipping ? 'card-flip' : 'card-unflip'}`}
                    style={{
                        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                        transformStyle: 'preserve-3d',
                        transition: flipping ? undefined : 'transform 0.15s ease',
                        background: 'rgba(255,255,255,0.04)',
                        backdropFilter: 'blur(28px)',
                        WebkitBackdropFilter: 'blur(28px)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '28px',
                        boxShadow: '0 0 0 1px rgba(0,229,255,0.06), 0 32px 64px rgba(0,0,0,0.6), 0 0 80px rgba(0,119,182,0.1)',
                        padding: '36px 36px 32px',
                        animation: 'pulseGlow 4s ease-in-out infinite',
                    }}
                >
                    {/* Top glow line */}
                    <div className="absolute top-0 left-8 right-8 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.6), transparent)' }} />

                    {/* Mode toggle tabs */}
                    <div className="flex rounded-xl p-1 mb-8" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                        {['login', 'register'].map(m => (
                            <button
                                key={m}
                                onClick={() => mode !== m && switchMode()}
                                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 tracking-wide capitalize ${
                                    mode === m
                                        ? 'text-white shadow-lg'
                                        : 'text-slate-500 hover:text-slate-300'
                                }`}
                                style={mode === m ? {
                                    background: 'linear-gradient(135deg, rgba(0,119,182,0.8), rgba(0,180,216,0.6))',
                                    boxShadow: '0 0 20px rgba(0,180,216,0.25)',
                                } : {}}
                            >
                                {m === 'login' ? '🔐 Sign In' : '✨ Sign Up'}
                            </button>
                        ))}
                    </div>

                    {/* ─── LOGIN FORM ─── */}
                    {mode === 'login' && (
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="mb-6">
                                <h2 className="text-2xl font-black text-white tracking-tight">Welcome back</h2>
                                <p className="text-slate-500 text-sm mt-1">Sign in to your medical workspace</p>
                            </div>

                            <GlowInput id="login-email" label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)}
                                icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>} />

                            <div className="relative">
                                <GlowInput id="login-password" label="Password" type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                                    icon={
                                        <button type="button" onClick={() => setShowPass(p => !p)} className="hover:text-cyan-400 transition-colors">
                                            {showPass
                                                ? <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                                                : <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                            }
                                        </button>
                                    }
                                />
                            </div>

                            <div className="flex justify-end">
                                <button type="button" className="text-xs text-cyan-400/70 hover:text-cyan-400 transition-colors">Forgot password?</button>
                            </div>

                            <PulseButton type="submit" loading={loading}>Sign In →</PulseButton>

                            {/* Demo credentials hint */}
                            <div className="mt-4 p-3 rounded-xl text-center" style={{ background: 'rgba(0,180,216,0.06)', border: '1px solid rgba(0,180,216,0.12)' }}>
                                <p className="text-[11px] text-slate-500 font-medium">Demo: <span className="text-cyan-400/80">admin@example.com</span> / <span className="text-cyan-400/80">password</span></p>
                            </div>
                        </form>
                    )}

                    {/* ─── REGISTER FORM ─── */}
                    {mode === 'register' && (
                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="mb-6">
                                <h2 className="text-2xl font-black text-white tracking-tight">Create account</h2>
                                <p className="text-slate-500 text-sm mt-1">Join MediPredicta — intelligent healthcare</p>
                            </div>

                            <GlowInput id="reg-name" label="Full Name" value={name} onChange={e => setName(e.target.value)}
                                icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>} />

                            <GlowInput id="reg-email" label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)}
                                icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>} />

                            <GlowInput id="reg-pass" label="Password" type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                                icon={<button type="button" onClick={() => setShowPass(p => !p)} className="hover:text-cyan-400 transition-colors">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                </button>} />

                            <GlowInput id="reg-confirm" label="Confirm Password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                                icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>} />

                            {/* Role selector */}
                            <div className="relative">
                                <label className="block text-[10px] text-cyan-400 font-semibold tracking-widest uppercase mb-1.5 ml-0.5">Account Type</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { val: 'patient', icon: '🧑‍⚕️', label: 'Patient' },
                                        { val: 'doctor',  icon: '👨‍⚕️', label: 'Doctor' },
                                        { val: 'admin',   icon: '🔧', label: 'Admin' },
                                    ].map(r => (
                                        <button
                                            type="button"
                                            key={r.val}
                                            onClick={() => setRole(r.val)}
                                            className={`py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                                role === r.val
                                                    ? 'text-white scale-[1.03]'
                                                    : 'text-slate-500 hover:text-slate-300'
                                            }`}
                                            style={role === r.val ? {
                                                background: 'linear-gradient(135deg, rgba(0,119,182,0.7), rgba(6,214,160,0.5))',
                                                border: '1px solid rgba(0,229,255,0.3)',
                                                boxShadow: '0 0 16px rgba(0,180,216,0.2)',
                                            } : {
                                                background: 'rgba(255,255,255,0.04)',
                                                border: '1px solid rgba(255,255,255,0.06)',
                                            }}
                                        >
                                            <div className="text-base mb-0.5">{r.icon}</div>
                                            {r.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <PulseButton type="submit" loading={loading}>Create Account →</PulseButton>
                        </form>
                    )}

                    {/* Bottom link */}
                    <div className="mt-6 text-center">
                        <p className="text-xs text-slate-600">
                            {mode === 'login' ? "Don't have an account?" : 'Already registered?'}
                            {' '}
                            <button onClick={switchMode} className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors hover:underline">
                                {mode === 'login' ? 'Sign up free' : 'Sign in here'}
                            </button>
                        </p>
                    </div>

                    {/* Bottom glow line */}
                    <div className="absolute bottom-0 left-8 right-8 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(6,214,160,0.4), transparent)' }} />
                </div>

                {/* Floating badge — bottom */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-700 tracking-widest uppercase font-medium select-none">
                    🔒 256-bit encrypted · HIPAA compliant
                </div>
            </div>
        </>
    );
};

export default AuthPage;
