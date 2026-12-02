'use client';

import { useState } from 'react';

type RoofType = 'shingle' | 'metal' | 'flat' | 'repair';
type HomeSize = 'small' | 'medium' | 'large';

interface EstimatorProps {
    businessName: string;
    city: string;
    accentHex: string;
    currency?: 'CAD' | 'USD';
    postalPlaceholder?: string;
}

const ESTIMATES: Record<RoofType, Record<HomeSize, [number, number]>> = {
    shingle: {
        small: [5200, 7400],
        medium: [7800, 11500],
        large: [12000, 17500],
    },
    metal: {
        small: [13500, 18500],
        medium: [19000, 26500],
        large: [27000, 38000],
    },
    flat: {
        small: [4800, 7200],
        medium: [7500, 11800],
        large: [12500, 18500],
    },
    repair: {
        small: [450, 950],
        medium: [850, 1650],
        large: [1500, 2900],
    },
};

const ROOF_OPTIONS: { id: RoofType; label: string; detail: string }[] = [
    { id: 'shingle', label: 'Asphalt Shingles', detail: '25-Yr Architectural' },
    { id: 'metal', label: 'Standing Seam Metal', detail: '50-Yr Steel Panels' },
    { id: 'flat', label: 'Flat Roof System', detail: 'Torch-On / TPO' },
    { id: 'repair', label: 'Leak / Storm Repair', detail: 'Same-Day Fix' },
];

const SIZE_OPTIONS: { id: HomeSize; label: string; sqft: string }[] = [
    { id: 'small', label: 'Bungalow / Townhouse', sqft: 'Under 1,500 sq ft' },
    { id: 'medium', label: 'Standard 2-Storey', sqft: '1,500 – 2,500 sq ft' },
    { id: 'large', label: 'Large Detached', sqft: '2,500+ sq ft' },
];

function formatCurrency(n: number, currency: 'CAD' | 'USD' = 'CAD') {
    const locale = currency === 'USD' ? 'en-US' : 'en-CA';
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(n);
}

export default function RoofQuoteEstimator({
    businessName,
    city,
    accentHex,
    currency = 'CAD',
    postalPlaceholder = 'Postal (e.g. L5B)',
}: EstimatorProps) {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [roofType, setRoofType] = useState<RoofType>('shingle');
    const [homeSize, setHomeSize] = useState<HomeSize>('medium');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [postal, setPostal] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const [low, high] = ESTIMATES[roofType][homeSize];
    const currentStep = submitted ? 3 : step;

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSubmitted(true);
    }

    return (
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-[0_20px_50px_rgba(28,25,23,0.08)] p-6 sm:p-8 text-stone-900">
            {/* Soft Header + Rounded Progress Pills */}
            <div className="space-y-3 pb-5 mb-6 border-b border-stone-100">
                <div className="flex items-center justify-between gap-2">
                    <span
                        style={{ color: accentHex }}
                        className="text-xs font-semibold tracking-wide"
                    >
                        30-Second Roof Calculator
                    </span>
                    <span className="text-xs font-medium text-stone-400 bg-stone-100 px-3 py-1 rounded-full">
                        Step {currentStep} of 3
                    </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                    Instant {city} Roof Price
                </h2>
                <div className="grid grid-cols-3 gap-2 pt-1">
                    {[1, 2, 3].map((idx) => (
                        <div
                            key={idx}
                            style={
                                idx <= currentStep
                                    ? { backgroundColor: accentHex }
                                    : undefined
                            }
                            className={`h-2 rounded-full transition-colors ${
                                idx <= currentStep ? '' : 'bg-stone-100'
                            }`}
                        />
                    ))}
                </div>
            </div>

            {submitted ? (
                <div className="space-y-5 py-2">
                    <div className="bg-[#FDFBF7] border border-stone-200/80 rounded-2xl p-5">
                        <p className="text-xs font-medium text-stone-500">
                            Estimated {city} Range ({currency})
                        </p>
                        <p className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mt-1">
                            {formatCurrency(low, currency)} – {formatCurrency(high, currency)}
                        </p>
                    </div>
                    <div className="space-y-2 text-sm text-stone-600">
                        <p className="font-semibold text-stone-900">
                            Request saved for {name} ({postal.toUpperCase()})
                        </p>
                        <p className="text-xs leading-relaxed text-stone-500">
                            In a live deployment, this sends an instant SMS &amp; email
                            alert straight to {businessName} so a roofer can call you back
                            within 5 minutes.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setSubmitted(false);
                            setStep(1);
                        }}
                        className="text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                        Calculate Another Roof ↺
                    </button>
                </div>
            ) : step === 1 ? (
                <div className="space-y-5">
                    <p className="text-sm font-medium text-stone-600">
                        What type of roof work do you need?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {ROOF_OPTIONS.map((opt) => {
                            const active = roofType === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setRoofType(opt.id)}
                                    style={
                                        active
                                            ? {
                                                  borderColor: accentHex,
                                                  boxShadow: `0 0 0 1px ${accentHex}`,
                                              }
                                            : undefined
                                    }
                                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                        active
                                            ? 'bg-[#FDFBF7]'
                                            : 'border-stone-200/90 hover:border-stone-300 bg-white'
                                    }`}
                                >
                                    <div className="font-semibold text-sm text-stone-900">
                                        {opt.label}
                                    </div>
                                    <div className="text-xs text-stone-500 mt-1">
                                        {opt.detail}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                    <button
                        type="button"
                        onClick={() => setStep(2)}
                        style={{ backgroundColor: accentHex }}
                        className="w-full py-4 px-6 rounded-full text-white font-semibold text-sm shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                    >
                        Continue to Home Size →
                    </button>
                </div>
            ) : step === 2 ? (
                <div className="space-y-5">
                    <p className="text-sm font-medium text-stone-600">
                        How big is your home?
                    </p>
                    <div className="space-y-2.5">
                        {SIZE_OPTIONS.map((opt) => {
                            const active = homeSize === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setHomeSize(opt.id)}
                                    style={
                                        active
                                            ? {
                                                  borderColor: accentHex,
                                                  boxShadow: `0 0 0 1px ${accentHex}`,
                                              }
                                            : undefined
                                    }
                                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                                        active
                                            ? 'bg-[#FDFBF7]'
                                            : 'border-stone-200/90 hover:border-stone-300 bg-white'
                                    }`}
                                >
                                    <span className="font-semibold text-sm text-stone-900">
                                        {opt.label}
                                    </span>
                                    <span className="text-xs font-medium text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
                                        {opt.sqft}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="flex gap-2.5">
                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="px-5 py-4 rounded-full border border-stone-200 text-stone-700 text-sm font-semibold hover:bg-stone-50 cursor-pointer"
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={() => setStep(3)}
                            style={{ backgroundColor: accentHex }}
                            className="flex-1 py-4 px-6 rounded-full text-white font-semibold text-sm shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                        >
                            See Instant Price →
                        </button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="bg-[#FDFBF7] border border-stone-200/90 rounded-2xl p-4 flex items-center justify-between">
                        <div>
                            <div className="text-xs font-medium text-stone-500">
                                {city} Ballpark Estimate
                            </div>
                            <div className="text-2xl font-bold tracking-tight text-stone-900 mt-0.5">
                                {formatCurrency(low, currency)} – {formatCurrency(high, currency)}
                            </div>
                        </div>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-stone-200/70 text-stone-700">
                            {currency}
                        </span>
                    </div>

                    <div className="space-y-2.5">
                        <input
                            type="text"
                            required
                            placeholder="Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-2xl border border-stone-200 bg-stone-50/50 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-stone-400"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                            <input
                                type="tel"
                                required
                                placeholder="Phone Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-3.5 rounded-2xl border border-stone-200 bg-stone-50/50 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-stone-400"
                            />
                            <input
                                type="text"
                                required
                                placeholder={postalPlaceholder}
                                value={postal}
                                onChange={(e) => setPostal(e.target.value)}
                                className="w-full px-4 py-3.5 rounded-2xl border border-stone-200 bg-stone-50/50 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-stone-400"
                            />
                        </div>
                    </div>

                    <div className="flex gap-2.5 pt-1">
                        <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="px-5 py-4 rounded-full border border-stone-200 text-stone-700 text-sm font-semibold hover:bg-stone-50 cursor-pointer"
                        >
                            Back
                        </button>
                        <button
                            type="submit"
                            style={{ backgroundColor: accentHex }}
                            className="flex-1 py-4 px-6 rounded-full text-white font-semibold text-sm shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                        >
                            Book Free Roof Check →
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}
