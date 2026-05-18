import React, { useState } from 'react';
import { LuMessagesSquare } from 'react-icons/lu';
import builder from '../../assets/images/builder.svg';
import { Link } from 'react-router-dom';

const TYPES    = ['input', 'email', 'textarea', 'select', 'radios', 'checks', 'switch'];
const FEATURES = ['500 form submissions per month', 'Free Bootstrap form builder', 'Form validation included', 'No JS required'];

const ChevronDown = () => (
  <svg viewBox="0 0 20 20" className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none text-[#a7aeb8]" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
  </svg>
);

const DotsIcon = () => (
  <svg viewBox="0 0 128 512" className="w-3.5 h-3.5" fill="currentColor">
    <path d="M64 368a48 48 0 1 0 0 96 48 48 0 1 0 0-96zm0-160a48 48 0 1 0 0 96 48 48 0 1 0 0-96zM112 96A48 48 0 1 0 16 96a48 48 0 1 0 96 0z"/>
  </svg>
);

const previewBorder = (focused, hovered) => ({
  border: focused ? '1px solid #86b7fe' : '1px solid #d4dae3',
  boxShadow: focused
    ? '0 0 0 3px #4a8fcb'
    : hovered ? '0 0 0 3.5px rgba(134,183,254,0.45)' : 'none',
  transition: 'box-shadow .15s ease, border-color .15s ease',
});

const floatingLabel = (focused, isTextarea) => ({
  position: 'absolute', left: '11px', pointerEvents: 'none', zIndex: 1,
  transition: 'top .15s ease, font-size .15s ease, color .15s ease, transform .15s ease',
  ...(focused
    ? { top: '4px', fontSize: '10px', color: '#5a9cef', transform: 'none' }
    : isTextarea
      ? { top: '12px', fontSize: '13px', color: '#9ca3af', transform: 'none' }
      : { top: '50%', fontSize: '13px', color: '#9ca3af', transform: 'translateY(-50%)' }),
});

export default function FormBuilder() {
  const [style,         setStyle]         = useState('floating');
  const [fields,        setFields]        = useState([
    { id: 1, type: 'email',    label: 'Email Address', required: true },
    { id: 2, type: 'textarea', label: 'Message',       required: true },
  ]);
  const [dismissed,     setDismissed]     = useState(false);
  const [menu,          setMenu]          = useState(null);
  const [hovered,       setHovered]       = useState(null);
  const [focusedType,   setFocusedType]   = useState(null);
  const [focusedLabel,  setFocusedLabel]  = useState(null);
  const [previewFocused,setPreviewFocused]= useState(null);

  const upd    = (id, k, v) => setFields(f => f.map(x => x.id === id ? { ...x, [k]: v } : x));
  const del    = (id)       => setFields(f => f.filter(x => x.id !== id));
  const add    = ()         => setFields(f => [...f, { id: Date.now(), type: 'input', label: `New Field ${f.length + 1}`, required: false }]);
  const move   = (i, dir)   => {
    const u = [...fields];
    if (dir === 'down' && i < u.length - 1) [u[i], u[i+1]] = [u[i+1], u[i]];
    else if (dir === 'up' && i > 0)         [u[i], u[i-1]] = [u[i-1], u[i]];
    setFields(u);
  };
  const insert = (i, pos)   => {
    const u = [...fields];
    u.splice(pos === 'above' ? i : i + 1, 0, { id: Date.now(), type: 'input', label: `New Field ${u.length + 1}`, required: false });
    setFields(u);
  };

  const focusBorder = (active) => active ? '2.5px solid #86b7fe' : '1px solid #e0e5ec';

  return (
    <div className="bg-white min-h-screen">

      {/* HERO */}
      <header className="relative overflow-hidden bg-[#f2f6fc] pb-12">
        <div className="max-w-6xl mx-auto px-6 pt-10 pb-6 text-center relative z-10">
          <h1 className="text-4xl font-bold mb-2 text-[#212832]">Bootstrap Form Builder</h1>
          <p className="text-lg text-[#69707a]">Build Bootstrap 5 forms quickly and easily with SB Form Builder!</p>
          <img src={builder} alt="Woman with hard hat"
            className="absolute top-8 bottom-0 h-46 w-50 object-contain"
            onError={e => e.currentTarget.style.display = 'none'} />
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 pt-8 pb-20">

        {/* Alert */}
        {!dismissed && (
          <div className="flex items-center text-md px-4 py-3 rounded mb-6 text-gray-800">
            <p>
              Thanks for using our new form builder, we'd love for you to{' '}
              <Link to="/sb-form-builder-feedback/issues" className="font-semibold text-red-600 hover:underline">leave feedback</Link>{' '}
              so we can improve this tool!
              <button onClick={() => setDismissed(true)} className="ml-4 opacity-60 hover:opacity-100 font-bold text-base">✕</button>
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">

          {/* LEFT */}
          <div className="lg:col-span-7">
            <p className="text-center text-xs font-bold uppercase tracking-widest mb-2 text-[#69707a]">Form Style</p>

            <div className="bg-white rounded border border-[#e0e5ec] mb-4 px-6 py-7 flex justify-center gap-8 shadow-[0_0_25px_0_rgba(0,0,0,0.15)]">
              {[['bootstrap','Bootstrap'],['floating','Bootstrap Floating Labels']].map(([v, l]) => (
                <label key={v} className="flex items-center gap-2 cursor-pointer text-sm text-[#4a515b]">
                  <input type="radio" name="style" value={v} checked={style === v}
                    onChange={() => setStyle(v)} className="w-4 h-4 accent-[#dc392d]" />
                  {l}
                </label>
              ))}
            </div>

            <p className="text-center text-xs font-bold uppercase tracking-widest mb-2 text-[#69707a]">Form Fields</p>
            <div className="space-y-2">
              {fields.map((field, idx) => (
                <div key={field.id}
                  className="bg-white rounded border border-[#e0e5ec] flex items-center gap-3 px-3 py-6 transition-all relative hover:bg-gray-100 shadow-[0_0_25px_0_rgba(0,0,0,0.15)]"
                  onMouseEnter={() => setHovered(field.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Type */}
                  <div className="relative flex-none w-32 rounded px-3 pt-5 pb-1 cursor-text"
                    style={{ border: focusBorder(focusedType === field.id) }}
                    onClick={e => e.currentTarget.querySelector('select')?.focus()}>
                    <label className="absolute top-1 left-3 text-[10px] font-semibold uppercase tracking-wide pointer-events-none text-[#a7aeb8]">Type</label>
                    <select value={field.type} onChange={e => upd(field.id, 'type', e.target.value)}
                      onFocus={() => setFocusedType(field.id)} onBlur={() => setFocusedType(null)}
                      className="w-full text-sm bg-transparent border-0 outline-none appearance-none pr-4 text-[#4a515b]">
                      {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <ChevronDown />
                  </div>

                  {/* Label */}
                  <div className="relative flex-1 rounded px-3 pt-5 pb-1"
                    style={{ border: focusBorder(focusedLabel === field.id) }}>
                    <label className="absolute top-1 left-3 text-[10px] font-semibold uppercase tracking-wide pointer-events-none text-[#a7aeb8]">Label</label>
                    <input type="text" value={field.label} onChange={e => upd(field.id, 'label', e.target.value)}
                      onFocus={() => setFocusedLabel(field.id)} onBlur={() => setFocusedLabel(null)}
                      className="w-full text-sm bg-transparent border-0 outline-none text-[#4a515b]" />
                  </div>

                  {/* Required */}
                  <label className="flex items-center gap-1.5 text-sm cursor-pointer shrink-0 text-[#69707a]">
                    <input type="checkbox" checked={field.required}
                      onChange={e => upd(field.id, 'required', e.target.checked)}
                      className="w-4 h-4 rounded accent-[#dc392d]" />
                    <span className="text-xs font-medium">Required</span>
                  </label>

                  {/* ⋮ menu */}
                  <div className="relative shrink-0">
                    <button onClick={() => setMenu(menu === field.id ? null : field.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer text-[#dc392d]">
                      <DotsIcon />
                    </button>
                    {menu === field.id && (
                      <div className="absolute right-0 top-9 z-50 bg-white rounded shadow-xl border border-[#e0e5ec] py-1 w-44">
                        {[
                          idx > 0 && ['up', 'Move Up', 'M239 111c9.4-9.4 24.6-9.4 33.9 0L465 303c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-175-175L81 337c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9L239 111z'],
                          idx < fields.length - 1 && ['down', 'Move Down', 'M239 401c9.4 9.4 24.6 9.4 33.9 0L465 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-175 175L81 175c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9L239 401z'],
                        ].filter(Boolean).map(([dir, label, path]) => (
                          <button key={dir} onClick={() => { move(idx, dir); setMenu(null); }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-[#4a515b]">
                            <svg viewBox="0 0 512 512" className="w-4 h-4" fill="currentColor"><path d={path}/></svg>
                            {label}
                          </button>
                        ))}
                        {[['above','Insert Above'],['below','Insert Below']].map(([pos, label]) => (
                          <button key={pos} onClick={() => { insert(idx, pos); setMenu(null); }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-[#4a515b]">
                            <svg viewBox="0 0 448 512" className="w-4 h-4" fill="currentColor">
                              <path d="M248 72c0-13.3-10.7-24-24-24s-24 10.7-24 24V232H40c-13.3 0-24 10.7-24 24s10.7 24 24 24H200V440c0 13.3 10.7 24 24 24s24-10.7 24-24V280H408c13.3 0 24-10.7 24-24s-10.7-24-24-24H248V72z"/>
                            </svg>
                            {label}
                          </button>
                        ))}
                        <div className="border-t border-[#e0e5ec] my-1"/>
                        <button onClick={() => { del(field.id); setMenu(null); }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-[#dc392d]">
                          <svg viewBox="0 0 448 512" className="w-4 h-4" fill="currentColor">
                            <path d="M170.5 51.6L151.5 80h145l-19-28.4c-1.5-2.2-4-3.6-6.7-3.6H177.1c-2.7 0-5.2 1.3-6.7 3.6zm147-26.6L354.2 80H368h48 8c13.3 0 24 10.7 24 24s-10.7 24-24 24h-8V432c0 44.2-35.8 80-80 80H112c-44.2 0-80-35.8-80-80V128H24c-13.3 0-24-10.7-24-24S10.7 80 24 80h8H80 93.8l36.7-55.1C140.9 9.4 158.4 0 177.1 0h93.7c18.7 0 36.2 9.4 46.6 24.9zM80 128V432c0 17.7 14.3 32 32 32H336c17.7 0 32-14.3 32-32V128H80z"/>
                          </svg>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              <button onClick={add}
                className="w-full py-7 bg-gray-100 hover:bg-gray-200 text-sm rounded border-2 border-dashed border-[#d4dae3] text-[#a7aeb8] transition-colors">
                + Add new field
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5 lg:sticky lg:top-10 lg:self-start">
            <p className="text-center text-xs font-bold uppercase tracking-widest mb-2 text-[#69707a]">Form Preview</p>
            <div className="bg-white rounded-md border border-[#e0e5ec] p-4 space-y-3 shadow-[0_0_25px_0_rgba(0,0,0,0.15)]">
              {fields.map(field => {
                const isFloating = style === 'floating';
                const isFocused  = previewFocused === field.id;
                const isHovered  = hovered === field.id;
                const isTextarea = field.type === 'textarea';
                const inputPad   = isFloating ? (isFocused ? (isTextarea ? '22px 12px 8px' : '20px 12px 6px') : '12px') : '8px 12px';

                return (
                  <div key={field.id}>
                    {!isFloating && (
                      <label className="block text-sm mb-1 text-[#4a515b]">{field.label}</label>
                    )}
                    <div className="relative rounded" style={previewBorder(isFocused, isHovered)}>
                      {isFloating && (
                        <label style={floatingLabel(isFocused, isTextarea)}>{field.label}</label>
                      )}
                      {isTextarea ? (
                        <textarea rows={5} onFocus={() => setPreviewFocused(field.id)} onBlur={() => setPreviewFocused(null)}
                          className="w-full resize-none outline-none bg-transparent rounded text-sm text-[#69707a]"
                          style={{ padding: inputPad, transition: 'padding .15s ease' }} />
                      ) : (
                        <input type={field.type === 'email' ? 'email' : 'text'}
                          onFocus={() => setPreviewFocused(field.id)} onBlur={() => setPreviewFocused(null)}
                          className="w-full outline-none bg-transparent rounded text-sm text-[#69707a]"
                          style={{ padding: inputPad, transition: 'padding .15s ease' }} />
                      )}
                    </div>
                  </div>
                );
              })}
              <button className="w-full text-white py-3 rounded text-sm font-semibold opacity-75 bg-[#dc392d]">Submit</button>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col items-center gap-3 max-w-sm mx-auto">
          <p className="text-sm text-[#69707a]">Finished building?</p>
          <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3.5 rounded text-sm font-semibold transition-colors flex items-center justify-center gap-2">
            <svg viewBox="0 0 640 512" className="w-4 h-4" fill="currentColor">
              <path d="M392.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6z" opacity=".5"/>
              <path d="M473.4 121.4c-12.5 12.5-12.5 32.8 0 45.3L562.7 256l-89.4 89.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-112-112c-12.5-12.5-32.8-12.5-45.3 0zm-306.7 0c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l112 112c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256l89.4-89.4c12.5-12.5 12.5-32.8 0-45.3z"/>
            </svg>
            Get Form HTML
          </button>
          <button className="w-full bg-[#dc392d] text-white py-3.5 rounded text-sm font-semibold transition-colors">Get API Token</button>
          <p className="text-sm text-center text-[#69707a]">
            Something missing from our form builder?<br />
            <span className="font-semibold cursor-pointer hover:underline flex justify-center gap-2.5 text-[#dc392d]">
              <LuMessagesSquare /> Leave Feedback
            </span>
          </p>
        </div>
      </div>

      {/* Free Trial */}
      <section className="py-16 px-6 border-t border-gray-300">
        <div className="max-w-xl mx-auto text-center mb-10">
          <h2 className="text-2xl font-bold mb-2 text-[#212832]">Don't stop now! Make your form functional!</h2>
          <p className="text-base text-[#69707a]">Now that your form is built, make it functional with a subscription to SB Forms!</p>
        </div>
        <div className="max-w-lg mx-auto">
          <h3 className="text-xl font-bold mb-2 text-[#212832]">Start your 10 day free trial!</h3>
          <p className="text-sm leading-relaxed mb-5 text-[#69707a]">
            No credit card is required to start your trial. All you need to do is login or create an account on Start Bootstrap to get started! After the trial period ends, we have one, simple plan:
          </p>
          <ul className="space-y-2 mb-5">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#69707a]">
                <svg viewBox="0 0 512 512" className="w-4 h-4 shrink-0 fill-[#00ac69]">
                  <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/>
                </svg>
                {f}
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed mb-8 text-[#69707a]">
            After signing up, you will be redirected to your account where you will{' '}
            <strong className="text-[#212832]">receive your access key</strong> and{' '}
            <strong className="text-[#212832]">setup instructions</strong> to get your form up and running before making a single payment!
          </p>
          <button className="w-full bg-[#dc392d] hover:opacity-90 text-white py-3.5 rounded text-sm font-semibold transition-colors">
            Sign up for your free trial now!
          </button>
        </div>
      </section>

    </div>
  );
}