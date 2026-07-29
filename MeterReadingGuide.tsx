import React, { useState, useEffect } from 'react';
import { Droplet, AlertTriangle, CheckCircle2, RotateCw, HelpCircle, ShieldAlert, Search } from 'lucide-react';

export const MeterReadingGuide: React.FC = () => {
  const [hasLeak, setHasLeak] = useState<boolean>(true);
  const [tapsOff, setTapsOff] = useState<boolean>(true);
  const [meterValue, setMeterValue] = useState<number>(1842.6);
  const [rotationAngle, setRotationAngle] = useState<number>(0);

  // Meter dial rotation simulation effect
  useEffect(() => {
    let interval: any = null;
    if (hasLeak && tapsOff) {
      interval = setInterval(() => {
        setRotationAngle((prev) => (prev + 12) % 360);
        setMeterValue((prev) => +(prev + 0.01).toFixed(2));
      }, 200);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [hasLeak, tapsOff]);

  return (
    <section id="meter-guide" className="py-14 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0678ff] text-xs font-semibold mb-3">
            <Droplet className="w-3.5 h-3.5 text-[#0678ff]" />
            <span>Water Meter & Leak Diagnostic Guide</span>
          </div>
          <h2 className="font-subhead text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            How to Read Your Meter & Test for Leaks
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Follow NAWASA's official self-test procedure to determine whether a leak exists on your property.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive Meter Dial Simulator Visual Card */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-blue-100 shadow-xl shadow-blue-500/5 relative">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#0678ff]"></div>
                <h3 className="font-subhead font-bold text-slate-900 text-base">
                  Interactive NAWASA Meter Simulator
                </h3>
              </div>
              <span className="text-xs font-bold text-[#0678ff] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                Live Simulation
              </span>
            </div>

            {/* Simulated Water Meter Graphic */}
            <div className="flex flex-col items-center justify-center py-6 bg-gradient-to-b from-slate-50 to-blue-50/30 rounded-2xl border border-slate-200 relative overflow-hidden">
              
              {/* Outer Casing */}
              <div className="w-60 h-60 rounded-full border-8 border-slate-700 bg-white shadow-inner flex flex-col items-center justify-center relative p-4">
                
                {/* NAWASA Brand Label on Dial */}
                <div className="text-[10px] font-bold tracking-widest text-[#0678ff] uppercase mb-1">
                  NAWASA • GRENADA
                </div>

                {/* Digital Reading Counter */}
                <div className="bg-slate-900 text-emerald-400 font-mono text-xl font-extrabold px-4 py-1.5 rounded-lg border-2 border-slate-700 tracking-wider shadow-inner my-2">
                  {meterValue.toFixed(1)} <span className="text-xs text-slate-400">m³</span>
                </div>

                {/* Revolving Sweep Dial / Low-Flow Indicator */}
                <div className="relative w-20 h-20 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center my-1">
                  {/* Rotating Indicator Wheel */}
                  <div
                    className="w-14 h-14 rounded-full border-2 border-dashed border-[#fe8b02] flex items-center justify-center transition-transform"
                    style={{ transform: `rotate(${rotationAngle}deg)` }}
                  >
                    <div className="w-3 h-3 bg-[#fe8b02] rounded-full shadow-xs"></div>
                  </div>
                  <div className="absolute w-2 h-2 bg-slate-800 rounded-full"></div>
                </div>

                <div className="text-[9px] text-slate-400 uppercase font-semibold mt-1">
                  {hasLeak && tapsOff ? '⚠️ REVOLVING DIAL = LEAK DETECTED' : 'STATIONARY DIAL = NO LEAK'}
                </div>
              </div>

              {/* Status Banner */}
              <div className={`mt-6 px-4 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-2 ${
                hasLeak && tapsOff
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              }`}>
                {hasLeak && tapsOff ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-[#fe8b02]" />
                    <span>Dial is revolving while taps are off = Leak Present!</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Dial is motionless = Taps & Pipes are Sealed.</span>
                  </>
                )}
              </div>

            </div>

            {/* Interactive Simulation Controls */}
            <div className="mt-6 space-y-3 pt-4 border-t border-slate-100">
              <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Test Simulation Controls
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTapsOff(!tapsOff)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    tapsOff
                      ? 'bg-blue-50 text-[#0678ff] border-blue-300'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{tapsOff ? 'All Taps Turned Off' : 'Turn Off All Taps'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHasLeak(!hasLeak)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    hasLeak
                      ? 'bg-amber-50 text-[#fe8b02] border-amber-300'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{hasLeak ? 'Simulate Pipe Leak: ON' : 'Simulate Pipe Leak: OFF'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Official Step-by-Step Leak Test Guide Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0678ff] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Official NAWASA Leak Test
            </div>

            <h3 className="font-subhead text-2xl font-bold text-slate-900 leading-snug">
              Step-by-Step Property Leak Detection
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">
              High water consumption can result from unsecured taps, estimated bills, or hidden underground line leaks. Perform this 3-step test to check your property:
            </p>

            <div className="space-y-4">
              
              {/* Step 1 */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-4 shadow-2xs">
                <div className="w-8 h-8 rounded-xl bg-[#0678ff] text-white font-bold flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Turn Off All Taps & Fixtures</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Ensure all indoor and outdoor taps, garden hoses, toilet valves, and appliances (washing machines) are completely shut off. Do not use water during the test.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-4 shadow-2xs">
                <div className="w-8 h-8 rounded-xl bg-[#0678ff] text-white font-bold flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Inspect Meter Dial & Low-Flow Indicator</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Open your meter box cover and examine the meter dial face. Watch the small red or silver low-flow triangle/wheel indicator.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-4 shadow-2xs">
                <div className="w-8 h-8 rounded-xl bg-[#fe8b02] text-white font-bold flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Evaluate Results & Report Leaks</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    If the dial or low-flow wheel is <strong>revolving</strong> while all taps remain off, a leak exists between your meter and property fixtures. Have a licensed plumber repair internal lines or contact NAWASA if the leak is at the meter coupling.
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Contact Banner */}
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between text-xs text-slate-700">
              <span className="font-medium">Need NAWASA to inspect a faulty meter coupling?</span>
              <a
                href="mailto:communications@nawasa.gd"
                className="font-bold text-[#0678ff] hover:underline"
              >
                communications@nawasa.gd
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
