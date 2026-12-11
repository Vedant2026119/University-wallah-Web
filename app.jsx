const { useState, useEffect, useMemo, useRef } = React;

    const RGPV_BRANCHES = [
      { id: 'AIML', name: 'CSE - AI & ML', group: 'Physics' },
      { id: 'CSE', name: 'Computer Science (CSE)', group: 'Chemistry' },
      { id: 'IT', name: 'Information Technology (IT)', group: 'Chemistry' },
      { id: 'AIDS', name: 'AI & Data Science (AIDS)', group: 'Physics' },
      { id: 'ECE', name: 'Electronics & Comm. (ECE)', group: 'Physics' },
      { id: 'ME', name: 'Mechanical Engineering (ME)', group: 'Physics' },
      { id: 'CE', name: 'Civil Engineering (CE)', group: 'Chemistry' },
      { id: 'EE', name: 'Electrical Engineering (EE)', group: 'Physics' },
    ];

    const SEMESTERS_BY_YEAR = {
      '1st Year': ['1st Sem', '2nd Sem'],
      '2nd Year': ['3rd Sem', '4th Sem'],
      '3rd Year': ['5th Sem', '6th Sem'],
      '4th Year': ['7th Sem', '8th Sem'],
    };

    function toProfessionalTopicTitle(raw) {
      if (!raw) return '';
      const acronyms = new Set([
        'RGPV', 'AVL', 'BST', 'CPU', 'DFS', 'BFS', 'DBMS', 'SQL', 'ACID',
        'CNN', 'RNN', 'LSTM', 'IC', 'MOSFET', 'BJT', 'DC', 'AC', 'CAD',
        'ODE', 'PDE', 'IVP', 'BVP', 'OOP', 'HTML', 'CSS', 'HTTP', 'API',
        '1D', '2D', '3D', 'OSI', 'TCP', 'IP', 'LED', 'LASER', 'He-Ne', 'NMR', 'IR', 'UV'
      ]);
      const minor = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by', 'in', 'of', 'with', 'via']);
      return raw
        .trim()
        .split(/\s+/)
        .map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9-]/g, '');
          if (acronyms.has(clean.toUpperCase())) {
            return word.replace(clean, clean.toUpperCase());
          }
          const lower = word.toLowerCase();
          if (idx > 0 && minor.has(lower)) return lower;
          return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join(' ');
    }

    function normalizeMathSymbols(str) {
      if (!str) return '';
      return str
        .replace(/\\\(/g, '$')
        .replace(/\\\)/g, '$')
        .replace(/\\\[/g, '$$')
        .replace(/\\\]/g, '$$')
        .replace(/\\left\s*\(/g, '(')
        .replace(/\\right\s*\)/g, ')')
        .replace(/\\left\s*\[/g, '[')
        .replace(/\\right\s*\]/g, ']')
        .replace(/\\left\s*\|/g, '|')
        .replace(/\\right\s*\|/g, '|')
        .replace(/\\left\s*\\\{/g, '{')
        .replace(/\\right\s*\\\}/g, '}')
        .replace(/\\left/g, '')
        .replace(/\\right/g, '')
        .replace(/\\(?:text|mathrm|textbf|textit|textrm|mathbf|mathit|operatorname)\s*\{([^}]*)\}/g, ' $1 ')
        .replace(/\\(?:vec|hat|bar|tilde|overline)\s*\{([^}]*)\}/g, '$1')
        .replace(/\\qquad/g, '   ')
        .replace(/\\quad/g, '  ')
        .replace(/\\[,;:!]/g, ' ')
        .replace(/\\ /g, ' ')
        .replace(/\\hbar/g, 'ℏ')
        .replace(/\\psi/g, 'ψ')
        .replace(/\\Psi/g, 'Ψ')
        .replace(/\\phi/g, 'φ')
        .replace(/\\Phi/g, 'Φ')
        .replace(/\\theta/g, 'θ')
        .replace(/\\Theta/g, 'Θ')
        .replace(/\\lambda/g, 'λ')
        .replace(/\\Lambda/g, 'Λ')
        .replace(/\\pi/g, 'π')
        .replace(/\\Pi/g, 'Π')
        .replace(/\\alpha/g, 'α')
        .replace(/\\beta/g, 'β')
        .replace(/\\gamma/g, 'γ')
        .replace(/\\Gamma/g, 'Γ')
        .replace(/\\delta/g, 'δ')
        .replace(/\\Delta/g, 'Δ')
        .replace(/\\epsilon/g, 'ε')
        .replace(/\\varepsilon/g, 'ε')
        .replace(/\\mu/g, 'μ')
        .replace(/\\nu/g, 'ν')
        .replace(/\\omega/g, 'ω')
        .replace(/\\Omega/g, 'Ω')
        .replace(/\\sigma/g, 'σ')
        .replace(/\\Sigma/g, 'Σ')
        .replace(/\\tau/g, 'τ')
        .replace(/\\rho/g, 'ρ')
        .replace(/\\eta/g, 'η')
        .replace(/\\partial/g, '∂')
        .replace(/\\nabla/g, '∇')
        .replace(/\\infty/g, '∞')
        .replace(/\\int/g, '∫')
        .replace(/\\oint/g, '∮')
        .replace(/\\sum/g, '∑')
        .replace(/\\prod/g, '∏')
        .replace(/\\propto/g, '∝')
        .replace(/\\approx/g, '≈')
        .replace(/\\neq/g, '≠')
        .replace(/\\leq/g, '≤')
        .replace(/\\geq/g, '≥')
        .replace(/\\le(?![a-zA-Z])/g, '≤')
        .replace(/\\ge(?![a-zA-Z])/g, '≥')
        .replace(/\\pm/g, '±')
        .replace(/\\mp/g, '∓')
        .replace(/\\times/g, '×')
        .replace(/\\cdot/g, '·')
        .replace(/\\div/g, '÷')
        .replace(/\\rightarrow/g, '→')
        .replace(/\\to(?![a-zA-Z])/g, '→')
        .replace(/\\Rightarrow/g, '⇒')
        .replace(/\\leftrightarrow/g, '↔')
        .replace(/\\in(?![a-zA-Z])/g, '∈')
        .replace(/\\forall/g, '∀')
        .replace(/\\exists/g, '∃')
        .replace(/\\sin/g, 'sin')
        .replace(/\\cos/g, 'cos')
        .replace(/\\tan/g, 'tan')
        .replace(/\\ln/g, 'ln')
        .replace(/\\log/g, 'log')
        .replace(/\\exp/g, 'exp')
        .replace(/\\lim/g, 'lim')
        .replace(/\\max/g, 'max')
        .replace(/\\min/g, 'min')
        .replace(/\\det/g, 'det')
        .replace(/\\dots|\\ldots|\\cdots/g, '...')
        .replace(/\bdiv\s+([A-Z])\b/g, '∇ · $1')
        .replace(/\bcurl\s+([A-Z])\b/g, '∇ × $1')
        .replace(/\bgrad\s+([A-Za-z])\b/g, '∇$1')
        .replace(/\brho\b/g, 'ρ')
        .replace(/\bepsilon_0\b/g, 'ε₀')
        .replace(/\bepsilon\b/g, 'ε')
        .replace(/\bmu_0\b/g, 'μ₀')
        .replace(/-\s*d([A-Z])\s*\/\s*dt\b/g, '-∂$1/∂t')
        .replace(/\bd([A-Z])\s*\/\s*dt\b/g, '∂$1/∂t');
    }

    function extractBalancedGroup(str, startIndex) {
      if (str[startIndex] !== '{') return null;
      let depth = 0;
      for (let i = startIndex; i < str.length; i++) {
        if (str[i] === '{') depth++;
        else if (str[i] === '}') {
          depth--;
          if (depth === 0) {
            return {
              content: str.slice(startIndex + 1, i),
              endIndex: i,
            };
          }
        }
      }
      return null;
    }

    function renderMathFragment(rawExpr, keyPrefix = 'm') {
      const expr = normalizeMathSymbols(rawExpr);
      const nodes = [];
      let i = 0;

      while (i < expr.length) {
        if (expr.startsWith('\\frac', i)) {
          let cursor = i + 5;
          while (cursor < expr.length && /\s/.test(expr[cursor])) cursor++;
          const numGrp = extractBalancedGroup(expr, cursor);
          if (numGrp) {
            let denCursor = numGrp.endIndex + 1;
            while (denCursor < expr.length && /\s/.test(expr[denCursor])) denCursor++;
            const denGrp = extractBalancedGroup(expr, denCursor);
            if (denGrp) {
              nodes.push(
                <span
                  key={`${keyPrefix}-frac-${i}`}
                  className="inline-flex flex-col items-center align-middle mx-1 my-0.5 text-center leading-tight"
                >
                  <span className="px-1.5 pb-0.5 border-b border-stone-800 text-[0.92em]">
                    {renderMathFragment(numGrp.content, `${keyPrefix}-n-${i}`)}
                  </span>
                  <span className="px-1.5 pt-0.5 text-[0.92em]">
                    {renderMathFragment(denGrp.content, `${keyPrefix}-d-${i}`)}
                  </span>
                </span>
              );
              i = denGrp.endIndex + 1;
              continue;
            }
          }
        }

        if (expr.startsWith('\\sqrt', i)) {
          let cursor = i + 5;
          while (cursor < expr.length && /\s/.test(expr[cursor])) cursor++;
          const radGrp = extractBalancedGroup(expr, cursor);
          if (radGrp) {
            nodes.push(
              <span key={`${keyPrefix}-sqrt-${i}`} className="inline-flex items-center">
                <span>√</span>
                <span className="border-t border-stone-800 px-0.5">
                  {renderMathFragment(radGrp.content, `${keyPrefix}-sq-${i}`)}
                </span>
              </span>
            );
            i = radGrp.endIndex + 1;
            continue;
          }
        }

        if (expr[i] === '^' || expr[i] === '_') {
          const isSup = expr[i] === '^';
          let cursor = i + 1;
          let scriptContent = '';
          if (expr[cursor] === '{') {
            const grp = extractBalancedGroup(expr, cursor);
            if (grp) {
              scriptContent = grp.content;
              i = grp.endIndex + 1;
            } else {
              scriptContent = expr[cursor] || '';
              i = cursor + 1;
            }
          } else {
            scriptContent = expr[cursor] || '';
            i = cursor + 1;
          }
          const Tag = isSup ? 'sup' : 'sub';
          nodes.push(
            <Tag key={`${keyPrefix}-sc-${i}`} className="text-[0.74em] leading-none">
              {renderMathFragment(scriptContent, `${keyPrefix}-sci-${i}`)}
            </Tag>
          );
          continue;
        }

        if (expr[i] === '{' || expr[i] === '}') {
          i++;
          continue;
        }

        nodes.push(expr[i]);
        i++;
      }

      return <span className="inline">{nodes}</span>;
    }

    function renderInlineMathString(line, keyPrefix = 'ln') {
      if (!line) return null;
      const normalizedLine = String(line)
        .replace(/\\\(/g, '$')
        .replace(/\\\)/g, '$')
        .replace(/\\\[/g, '$')
        .replace(/\\\]/g, '$');
      const parts = normalizedLine.split(/(\$[^$]+\$)/g);
      return (
        <span className="inline">
          {parts.map((part, idx) => {
            if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
              return (
                <span
                  key={`${keyPrefix}-math-${idx}`}
                  className="font-serif italic text-stone-950 px-0.5"
                >
                  {renderMathFragment(part.slice(1, -1), `${keyPrefix}-mf-${idx}`)}
                </span>
              );
            }
            const hasRawMath = /\\(?:frac|sqrt|hbar|psi|Psi|phi|Phi|theta|Theta|lambda|Lambda|pi|Pi|alpha|beta|gamma|Gamma|delta|Delta|epsilon|varepsilon|mu|nu|omega|Omega|sigma|Sigma|tau|rho|eta|partial|nabla|infty|int|oint|sum|prod|propto|approx|neq|leq|geq|le|ge|pm|mp|times|cdot|div|rightarrow|to|Rightarrow|leftrightarrow|in|forall|exists|sin|cos|tan|ln|log|exp|lim|text|mathrm|mathbf|vec|hat|bar)|\b(?:div|curl|grad|rho|epsilon|mu_0)\b|[A-Za-z0-9)\]}]\s*\^\s*(?:\{[^}]+\}|[A-Za-z0-9+-]+)|[A-Za-z0-9)\]}]\s*_\s*(?:\{[^}]+\}|[A-Za-z0-9]+)/.test(
              part
            );
            const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
            return (
              <span key={`${keyPrefix}-txt-${idx}`} className="inline">
                {boldParts.map((bp, bIdx) => {
                  if (bp.startsWith('**') && bp.endsWith('**') && bp.length > 4) {
                    const innerBold = bp.slice(2, -2);
                    return (
                      <strong key={`${keyPrefix}-b-${idx}-${bIdx}`} className="font-extrabold text-stone-900">
                        {hasRawMath
                          ? renderMathFragment(innerBold, `${keyPrefix}-bmf-${idx}-${bIdx}`)
                          : innerBold}
                      </strong>
                    );
                  }
                  return (
                    <React.Fragment key={`${keyPrefix}-t-${idx}-${bIdx}`}>
                      {hasRawMath
                        ? renderMathFragment(bp, `${keyPrefix}-rmf-${idx}-${bIdx}`)
                        : bp}
                    </React.Fragment>
                  );
                })}
              </span>
            );
          })}
        </span>
      );
    }

    function MathRichText({ text, inline = false }) {
      if (!text) return null;
      if (inline) {
        return renderInlineMathString(text, 'inl');
      }

      const blockSegments = String(text).split(/(\$\$[\s\S]*?\$\$)/g);
      return (
        <div className="space-y-2 text-xs sm:text-sm text-stone-800 leading-relaxed">
          {blockSegments.map((seg, sIdx) => {
            const trimmed = seg.trim();
            if (!trimmed) return null;
            if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
              const innerEq = trimmed.slice(2, -2).trim();
              return (
                <div
                  key={`eq-${sIdx}`}
                  className="my-2.5 py-2.5 px-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-center font-serif text-sm sm:text-base text-stone-950 overflow-x-auto"
                >
                  {renderMathFragment(innerEq, `eqf-${sIdx}`)}
                </div>
              );
            }

            const lines = seg.split('\n').filter((l) => l.trim().length > 0);
            return lines.map((line, lIdx) => {
              const cleanLine = line.trim();
              if (cleanLine.startsWith('- ') || cleanLine.startsWith('• ')) {
                return (
                  <div key={`li-${sIdx}-${lIdx}`} className="flex items-start gap-2 pl-2">
                    <span className="text-orange-600 font-black mt-0.5">•</span>
                    <div className="flex-1">
                      {renderInlineMathString(cleanLine.slice(2), `li-${sIdx}-${lIdx}`)}
                    </div>
                  </div>
                );
              }
              return (
                <p key={`p-${sIdx}-${lIdx}`}>
                  {renderInlineMathString(cleanLine, `p-${sIdx}-${lIdx}`)}
                </p>
              );
            });
          })}
        </div>
      );
    }

    function RGPVExamDiagramCard({ topicName, questionText }) {
      const combined = `${topicName || ''} ${questionText || ''}`.toLowerCase();
      const googleSearchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
        `${topicName || questionText || 'RGPV engineering'} labeled diagram`
      )}`;

      if (/potential box|1d box|schrodinger/.test(combined)) {
        return (
          <div className="my-3 p-3.5 rounded-2xl bg-white border border-amber-200 shadow-xs space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                Neat Labeled Diagram — Particle in a 1D Infinite Potential Well
              </div>
              <a
                href={googleSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-bold text-orange-700 hover:underline"
              >
                View on Google Images ↗
              </a>
            </div>
            <svg viewBox="0 0 420 175" className="w-full max-w-md mx-auto h-auto">
              <line x1="115" y1="22" x2="115" y2="145" stroke="#1c1917" strokeWidth="2.5" />
              <line x1="305" y1="22" x2="305" y2="145" stroke="#1c1917" strokeWidth="2.5" />
              <line x1="75" y1="145" x2="345" y2="145" stroke="#1c1917" strokeWidth="2" />
              <text x="72" y="42" fontSize="11" fontWeight="bold" fill="#b45309">V = ∞</text>
              <text x="313" y="42" fontSize="11" fontWeight="bold" fill="#b45309">V = ∞</text>
              <text x="190" y="138" fontSize="11" fontWeight="bold" fill="#15803d">V(x) = 0</text>
              <text x="103" y="162" fontSize="11" fontWeight="bold" fill="#1c1917">x = 0</text>
              <text x="294" y="162" fontSize="11" fontWeight="bold" fill="#1c1917">x = L</text>
              <path d="M 115 115 Q 210 65 305 115" fill="none" stroke="#ea580c" strokeWidth="2.2" />
              <text x="200" y="82" fontSize="10" fontWeight="bold" fill="#ea580c">n = 1 (ψ₁)</text>
              <path d="M 115 62 Q 162 28 210 62 T 305 62" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 2" />
              <text x="200" y="34" fontSize="10" fontWeight="bold" fill="#2563eb">n = 2 (ψ₂)</text>
            </svg>
          </div>
        );
      }

      if (/diagram|explain|construction|working|cycle|transformer|newton|laser/.test(combined)) {
        return (
          <div className="my-2.5 p-3 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-stone-800">
              Need reference schematic / textbook figure for this question?
            </div>
            <a
              href={googleSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-orange-50 border border-amber-300 text-xs font-black text-orange-700"
            >
              Search Diagram on Google ↗
            </a>
          </div>
        );
      }

      return null;
    }

    const RGPV_SUBJECT_BANK = {
      'BT-201': {
        code: 'BT-201',
        name: 'Engineering Physics',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Quantum Mechanics',
            weightage: 22,
            topics: [
              { name: 'Time-dependent and Time-independent Schrodinger Wave Equation', priority: 'High', weightage: 9, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Heisenberg Uncertainty Principle & Applications', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
              { name: 'Particle in 1D Potential Box & Eigenvalues', priority: 'High', weightage: 6, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Wave Optics',
            weightage: 20,
            topics: [
              { name: "Newton's Rings Experiment for Wavelength Determination", priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (b) [7M]' },
              { name: 'Michelson Interferometer & Fringe Formation', priority: 'Medium', weightage: 6, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Fraunhofer Diffraction & Diffraction Grating', priority: 'High', weightage: 6, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'LASER & Optical Fiber',
            weightage: 20,
            topics: [
              { name: 'Einstein Coefficients & Population Inversion', priority: 'High', weightage: 8, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
              { name: 'Ruby Laser and He-Ne Laser Construction & Working', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.4 (b) [7M]' },
              { name: 'Optical Fiber Acceptance Angle & Numerical Aperture', priority: 'Medium', weightage: 5, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Electromagnetism & Dielectrics',
            weightage: 20,
            topics: [
              { name: "Maxwell's Equations in Differential and Integral Form", priority: 'High', weightage: 9, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
              { name: 'Poynting Vector & Poynting Theorem', priority: 'High', weightage: 6, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.6 (a) [7M]' },
              { name: 'Dielectric Polarization Mechanisms & Clausius-Mossotti', priority: 'Medium', weightage: 5, askedCount: 2, janDecCount: 1, mayJuneCount: 1, section: 'Q.6 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Solid State & Superconductivity',
            weightage: 18,
            topics: [
              { name: 'Hall Effect & Determination of Carrier Concentration', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Meissner Effect, Type-I & Type-II Superconductors', priority: 'High', weightage: 6, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
              { name: 'Kronig-Penney Model & Band Theory of Solids', priority: 'Medium', weightage: 5, askedCount: 2, janDecCount: 1, mayJuneCount: 1, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-201)',
            questions: [
              { id: 'bt201-d25-1', unit: 'Unit 01', qNo: 'Q.1 (a)', marks: 7, section: 'Long Answer', topic: 'Particle in 1D Potential Box & Eigenvalues', text: 'Derive Time-Independent Schrodinger Wave Equation and find energy eigenvalues for a particle in a 1D Potential Box of width $L$.' },
              { id: 'bt201-d25-2', unit: 'Unit 01', qNo: 'Q.1 (b)', marks: 7, section: 'Numerical + Theory', topic: 'Heisenberg Uncertainty Principle & Applications', text: 'State Heisenberg Uncertainty Principle and prove that a free electron cannot exist inside the atomic nucleus.' },
              { id: 'bt201-d25-3', unit: 'Unit 03', qNo: 'Q.4 (a)', marks: 7, section: 'Derivation', topic: 'Einstein Coefficients & Population Inversion', text: 'Derive the relation between Einstein $A$ and $B$ coefficients and explain population inversion.' },
            ],
          },
          {
            session: 'RGPV June-2025 (BT-201)',
            questions: [
              { id: 'bt201-j25-1', unit: 'Unit 02', qNo: 'Q.2 (b)', marks: 7, section: 'Derivation', topic: "Newton's Rings Experiment for Wavelength Determination", text: "Explain the formation of Newton's rings in reflected light and derive the expression for wavelength $\\lambda$." },
              { id: 'bt201-j25-2', unit: 'Unit 04', qNo: 'Q.5 (b)', marks: 7, section: 'Derivation', topic: "Maxwell's Equations in Differential and Integral Form", text: "Write all four Maxwell's equations in differential and integral forms with physical significance." },
            ],
          },
        ],
      },
      'BT-102': {
        code: 'BT-102',
        name: 'Engineering Mathematics - I',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Calculus & Improper Integrals',
            weightage: 22,
            topics: [
              { name: "Rolle's Theorem, Lagrange's & Cauchy's Mean Value Theorems", priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: "Maclaurin's and Taylor's Series Expansion", priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
              { name: 'Beta and Gamma Functions & Their Relation', priority: 'High', weightage: 7, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Sequences and Series',
            weightage: 18,
            topics: [
              { name: "Convergence of Infinite Series: D'Alembert's Ratio & Cauchy's Root Test", priority: 'High', weightage: 9, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Fourier Series for Periodic Functions & Half-Range Expansions', priority: 'High', weightage: 9, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Multivariable Calculus (Differentiation)',
            weightage: 20,
            topics: [
              { name: "Partial Differentiation & Euler's Theorem on Homogeneous Functions", priority: 'High', weightage: 8, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
              { name: 'Jacobians & Properties of Jacobians', priority: 'Medium', weightage: 6, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.4 (b) [7M]' },
              { name: "Maxima and Minima of Functions of Two Variables (Lagrange's Method)", priority: 'High', weightage: 6, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Multivariable Calculus (Integration)',
            weightage: 20,
            topics: [
              { name: 'Double Integrals & Change of Order of Integration', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.6 (a) [7M]' },
              { name: 'Triple Integrals & Volume Calculation', priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.6 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Matrices & Linear Algebra',
            weightage: 20,
            topics: [
              { name: 'Rank of a Matrix & Consistency of Linear Equations', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem', priority: 'High', weightage: 8, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
              { name: 'Diagonalization of Matrices', priority: 'Medium', weightage: 5, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-102)',
            questions: [
              { id: 'bt102-d25-1', unit: 'Unit 01', qNo: 'Q.2 (a)', marks: 7, section: 'Proof + Numerical', topic: 'Beta and Gamma Functions & Their Relation', text: 'Prove the relation $B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$ and evaluate $\\int_0^\\infty x^4 e^{-x^2} dx$.' },
              { id: 'bt102-d25-2', unit: 'Unit 05', qNo: 'Q.7 (b)', marks: 7, section: 'Matrix Proof', topic: 'Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem', text: 'State Cayley-Hamilton Theorem and find the eigenvalues and eigenvectors of a $3 \\times 3$ symmetric matrix.' },
            ],
          },
        ],
      },
      'BT-202': {
        code: 'BT-202',
        name: 'Engineering Mathematics - II',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Ordinary Differential Equations I',
            weightage: 20,
            topics: [
              { name: 'Exact Differential Equations & Integrating Factors', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: "Linear & Bernoulli's Differential Equations", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Ordinary Differential Equations II',
            weightage: 20,
            topics: [
              { name: 'Higher Order Linear ODEs with Constant Coefficients', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
              { name: 'Method of Variation of Parameters', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Partial Differential Equations',
            weightage: 20,
            topics: [
              { name: "Lagrange's Linear Partial Differential Equations", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
              { name: "Charpit's Method for Non-Linear PDEs", priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.4 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Functions of Complex Variable',
            weightage: 20,
            topics: [
              { name: 'Analytic Functions & Cauchy-Riemann Equations', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.6 (a) [7M]' },
              { name: "Cauchy's Integral Theorem & Residue Theorem", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.6 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Vector Calculus',
            weightage: 20,
            topics: [
              { name: 'Gradient, Divergence, Curl & Directional Derivative', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: "Gauss Divergence, Stokes' & Green's Theorems", priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV June-2025 (BT-202)',
            questions: [
              { id: 'bt202-j25-1', unit: 'Unit 04', qNo: 'Q.6 (a)', marks: 7, section: 'Proof', topic: 'Analytic Functions & Cauchy-Riemann Equations', text: 'Derive the Cauchy-Riemann equations in Cartesian form for an analytic function $f(z) = u + iv$.' },
            ],
          },
        ],
      },
      'BT-203': {
        code: 'BT-203',
        name: 'Basic Mechanical Engineering (BME)',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Materials & Measurement',
            weightage: 18,
            topics: [
              { name: 'Classification of Engineering Materials & Iron-Carbon Diagram', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Vernier Caliper, Micrometer & Sine Bar Principles', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Fluids & Hydraulic Machines',
            weightage: 20,
            topics: [
              { name: "Bernoulli's Theorem & Venturimeter", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Working Principle of Centrifugal Pump & Pelton Turbine', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Thermodynamics & Steam Boilers',
            weightage: 22,
            topics: [
              { name: 'First & Second Laws of Thermodynamics and Carnot Cycle', priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
              { name: 'Babcock & Wilcox Boiler and Cochran Boiler', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Internal Combustion Engines',
            weightage: 22,
            topics: [
              { name: 'Otto Cycle and Diesel Cycle Air Standard Efficiency', priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Four-Stroke vs Two-Stroke Petrol & Diesel Engines', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Refrigeration & Air Conditioning',
            weightage: 18,
            topics: [
              { name: 'Vapour Compression Refrigeration System (VCRS)', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: 'Psychrometric Properties & Window Air Conditioner', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-203)',
            questions: [
              { id: 'bt203-d25-1', unit: 'Unit 04', qNo: 'Q.7 (a)', marks: 7, section: 'Derivation', topic: 'Otto Cycle and Diesel Cycle Air Standard Efficiency', text: 'Draw P-V and T-S diagrams of Otto Cycle and derive its air standard efficiency.' },
            ],
          },
        ],
      },
      'BT-204': {
        code: 'BT-204',
        name: 'Basic Civil Engineering & Mechanics',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Building Materials & Construction',
            weightage: 20,
            topics: [
              { name: 'Properties & Tests of Bricks, Cement and Concrete', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Types of Foundations & Stone/Brick Masonry', priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Surveying & Positioning',
            weightage: 20,
            topics: [
              { name: 'Chain Surveying, Prismatic Compass & Whole Circle Bearing', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Dumpy Level, Rise & Fall Method and Height of Instrument', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Mapping & Sensing',
            weightage: 18,
            topics: [
              { name: 'Contour Lines, Characteristics & Uses of Contours', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
              { name: 'Principles of Remote Sensing & EDM', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Forces & Equilibrium',
            weightage: 22,
            topics: [
              { name: "Lami's Theorem & Resolution of Coplanar Concurrent Forces", priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Support Reactions in Simply Supported & Overhanging Beams', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Centroid & Moment of Inertia',
            weightage: 20,
            topics: [
              { name: 'Centroid of Composite Plane Laminas (T, I, L Sections)', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: 'Parallel & Perpendicular Axis Theorems for Moment of Inertia', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-204)',
            questions: [
              { id: 'bt204-d25-1', unit: 'Unit 04', qNo: 'Q.7 (a)', marks: 7, section: 'Theorem + Numerical', topic: "Lami's Theorem & Resolution of Coplanar Concurrent Forces", text: "State and prove Lami's Theorem and list its conditions of applicability." },
            ],
          },
        ],
      },
      'BT-101': {
        code: 'BT-101',
        name: 'Engineering Chemistry',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Water Analysis & Treatment',
            weightage: 22,
            topics: [
              { name: 'Hardness of Water, EDTA Method & Numericals', priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Zeolite Process, Ion-Exchange & Boiler Troubles (Scale & Sludge)', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Fuels & Combustion',
            weightage: 20,
            topics: [
              { name: 'Proximate & Ultimate Analysis of Coal and Dulong Formula', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Bomb Calorimeter & Knocking / Octane-Cetane Number', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Lubricants & Mechanism',
            weightage: 18,
            topics: [
              { name: 'Thick-Film, Thin-Film & Extreme Pressure Lubrication Mechanisms', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
              { name: 'Viscosity Index, Flash & Fire Point, Cloud & Pour Point', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Polymers & Polymerization',
            weightage: 20,
            topics: [
              { name: 'Addition vs Condensation Polymerization & Bakelite / Nylon-6,6', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Conducting Polymers & Biodegradable Polymers', priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Phase Rule & Spectroscopy',
            weightage: 20,
            topics: [
              { name: 'Gibbs Phase Rule & One-Component Water System', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: 'Principles of UV-Visible and IR Spectroscopy', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-101)',
            questions: [
              { id: 'bt101-d25-1', unit: 'Unit 01', qNo: 'Q.1 (a)', marks: 7, section: 'Analytical', topic: 'Hardness of Water, EDTA Method & Numericals', text: 'Explain the EDTA complexometric method for determining total, permanent and temporary hardness of water.' },
            ],
          },
        ],
      },
      'BT-103': {
        code: 'BT-103',
        name: 'English for Communication',
        credits: 3,
        units: [
          {
            unit: 'Unit 01',
            title: 'Identifying Common Errors in Writing',
            weightage: 20,
            topics: [
              { name: 'Subject-Verb Agreement, Tenses & Prepositions', priority: 'High', weightage: 12, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Articles, Modifiers & Redundancy Correction', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Vocabulary Building & Comprehension',
            weightage: 20,
            topics: [
              { name: 'Prefixes, Suffixes, Synonyms, Antonyms & One-Word Substitution', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
              { name: 'Reading Comprehension & Precis Writing', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Communication Fundamentals',
            weightage: 20,
            topics: [
              { name: '7 Cs of Effective Communication & Verbal/Non-Verbal Barriers', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Developing Writing Skills',
            weightage: 20,
            topics: [
              { name: 'Paragraph Structure, Cohesive Devices & Technical Definitions', priority: 'High', weightage: 20, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.6 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Business Correspondence',
            weightage: 20,
            topics: [
              { name: 'Formal Business Letters, Job Application, Resume & Technical Report Writing', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-103)',
            questions: [
              { id: 'bt103-d25-1', unit: 'Unit 03', qNo: 'Q.4 (a)', marks: 7, section: 'Theory', topic: '7 Cs of Effective Communication & Verbal/Non-Verbal Barriers', text: 'Discuss the 7 Cs of effective communication and explain major organizational barriers.' },
            ],
          },
        ],
      },
      'BT-104': {
        code: 'BT-104',
        name: 'Basic Electrical & Electronics Engg.',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'DC Circuits & Network Theorems',
            weightage: 22,
            topics: [
              { name: "Kirchhoff's Laws, Superposition & Thevenin's Theorem", priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Star-Delta Transformation & Mesh/Nodal Analysis', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'AC Circuits & Resonance',
            weightage: 20,
            topics: [
              { name: 'Series RLC Circuit, Phasor Diagram & Resonance', priority: 'High', weightage: 12, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Three-Phase Star and Delta Connections', priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Transformers & Magnetic Circuits',
            weightage: 20,
            topics: [
              { name: 'Single-Phase Transformer EMF Equation, Losses & Efficiency', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Electrical Machines',
            weightage: 18,
            topics: [
              { name: 'DC Motor Working Principle & Three-Phase Induction Motor', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Digital Electronics & Semiconductor Devices',
            weightage: 20,
            topics: [
              { name: 'PN Junction Diode, Half-Wave & Full-Wave Rectifiers', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: "Logic Gates, De Morgan's Theorems & Half/Full Adders", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-104)',
            questions: [
              { id: 'bt104-d25-1', unit: 'Unit 03', qNo: 'Q.5 (a)', marks: 7, section: 'Derivation', topic: 'Single-Phase Transformer EMF Equation, Losses & Efficiency', text: 'Derive the EMF equation of a single-phase transformer and explain core and copper losses.' },
            ],
          },
        ],
      },
      'BT-105': {
        code: 'BT-105',
        name: 'Engineering Graphics',
        credits: 3,
        units: [
          {
            unit: 'Unit 01',
            title: 'Scales & Conic Sections',
            weightage: 20,
            topics: [
              { name: 'Plain Scale, Diagonal Scale & Representative Fraction (RF)', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Construction of Ellipse, Parabola, Hyperbola & Cycloid', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Projection of Points & Straight Lines',
            weightage: 22,
            topics: [
              { name: 'Lines Inclined to Both HP and VP & True Length Determination', priority: 'High', weightage: 22, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.3 (a) [14M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Projection of Planes & Solids',
            weightage: 22,
            topics: [
              { name: 'Projection of Prisms, Pyramids, Cylinder & Cone Inclined to HP/VP', priority: 'High', weightage: 22, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [14M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Section of Solids & Development of Surfaces',
            weightage: 18,
            topics: [
              { name: 'True Shape of Section & Lateral Surface Development', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [14M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Isometric Projection & AutoCAD',
            weightage: 18,
            topics: [
              { name: 'Isometric View vs Isometric Projection & Basic CAD Commands', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-105)',
            questions: [
              { id: 'bt105-d25-1', unit: 'Unit 01', qNo: 'Q.1 (a)', marks: 7, section: 'Drawing', topic: 'Plain Scale, Diagonal Scale & Representative Fraction (RF)', text: 'Define Representative Fraction (RF) and differentiate between Plain Scale and Diagonal Scale.' },
            ],
          },
        ],
      },
      'CS-303': {
        code: 'CS-303',
        name: 'Data Structures & Algorithms',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Arrays, Stacks & Queues',
            weightage: 20,
            topics: [
              { name: 'Infix to Postfix Conversion Using Stack & Circular Queue', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Linked Lists',
            weightage: 20,
            topics: [
              { name: 'Singly, Doubly & Circular Linked List Insertion/Deletion', priority: 'High', weightage: 20, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Trees & Balanced Search Trees',
            weightage: 22,
            topics: [
              { name: 'Binary Search Tree (BST) & AVL Tree Rotations (LL, RR, LR, RL)', priority: 'High', weightage: 22, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Graphs & Shortest Path Algorithms',
            weightage: 20,
            topics: [
              { name: "BFS, DFS, Dijkstra's Algorithm & Kruskal/Prim MST", priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Sorting & Hashing',
            weightage: 18,
            topics: [
              { name: 'Quick Sort, Merge Sort, Heap Sort & Collision Resolution', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (CS-303)',
            questions: [
              { id: 'cs303-d25-1', unit: 'Unit 03', qNo: 'Q.5 (a)', marks: 7, section: 'Algorithm', topic: 'Binary Search Tree (BST) & AVL Tree Rotations (LL, RR, LR, RL)', text: 'Explain all four AVL tree rotations (LL, RR, LR, RL) with a step-by-step insertion example.' },
            ],
          },
        ],
      },
    };

    function findBestRGPVLecture(subjectCode, topicName) {
      const combined = `${subjectCode || ''} ${topicName || ''}`.toLowerCase();
      if (/schrodinger|potential box|quantum|uncertainty/.test(combined)) {
        return {
          title: 'Schrodinger Wave Equation & Particle in 1D Box — RGPV Engineering Physics',
          videoId: 'Qe5WT22-AO8',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/laser|einstein|fiber|ruby|he-ne/.test(combined)) {
        return {
          title: 'Einstein Coefficients, Ruby & He-Ne Laser — RGPV Physics',
          videoId: 'oZp53g-C1mY',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/newton|interfer|diffraction|grating/.test(combined)) {
        return {
          title: "Newton's Rings & Diffraction Grating — RGPV Wave Optics",
          videoId: '8uG60_S3fT4',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/maxwell|poynting|dielectric/.test(combined)) {
        return {
          title: "Maxwell's Equations & Poynting Theorem — RGPV Physics",
          videoId: 'K40lNL3KsJ4',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/beta|gamma|euler|matrix|eigen|cayley|series|fourier/.test(combined)) {
        return {
          title: 'Engineering Mathematics Complete RGPV Unit Revision',
          videoId: 'WUvTyaaNkzM',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      return {
        title: `${subjectCode || 'RGPV'} — ${toProfessionalTopicTitle(topicName || 'Concept Lecture')}`,
        videoId: 'Qe5WT22-AO8',
        playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
      };
    }

    function buildTextbookRGPVSolution({ subjectCode, topicName, questionText, marks, userDraft }) {
      const cleanTopic = toProfessionalTopicTitle(topicName || 'Core RGPV Concept');
      const m = marks || 7;
      const combined = `${topicName || ''} ${questionText || ''}`.toLowerCase();

      if (/potential box|1d box/.test(combined)) {
        return {
          verdict: userDraft ? 'Evaluated & Model RGPV Answer Provided' : 'RGPV Textbook Model Answer',
          scoreLabel: `${m}/${m} Marks Format`,
          definitionSection:
            'A particle confined inside a one-dimensional infinite potential well (1D potential box) of width $L$ experiences zero potential energy inside the box ($0 < x < L$) and infinitely high rigid walls at the boundaries ($x = 0$ and $x = L$). Because the particle cannot escape the rigid walls, its wave function vanishes at the boundaries, leading to discrete quantized energy eigenvalues.',
          formulaBox: 'E_n = \\frac{n^2 h^2}{8 m L^2} = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2}, \\quad n = 1, 2, 3, ...',
          detailedSections: [
            {
              heading: '1. Time-Independent Schrodinger Wave Equation',
              content:
                'For a particle of mass $m$ moving along the $x$-axis with total energy $E$ and potential energy $V(x)$, the Time-Independent Schrodinger Wave Equation is:\n$$\\frac{d^2 \\psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V(x))\\psi = 0$$\nInside the box ($0 < x < L$), the potential energy is $V(x) = 0$, so the equation simplifies to:\n$$\\frac{d^2 \\psi}{dx^2} + k^2 \\psi = 0 \\quad \\text{where} \\quad k^2 = \\frac{2mE}{\\hbar^2}$$\n**Where:**\n- $\\psi(x)$ = Spatial wave function of the particle\n- $m$ = Mass of the microscopic particle\n- $\\hbar = \\frac{h}{2\\pi}$ = Reduced Planck constant',
            },
            {
              heading: '2. General Solution & Boundary Conditions',
              content:
                'The general solution of the second-order differential equation is:\n$$\\psi(x) = A \\sin(kx) + B \\cos(kx)$$\nApplying the first boundary condition $\\psi(0) = 0$ at $x = 0$:\n$$0 = A \\sin(0) + B \\cos(0) \\Rightarrow B = 0$$\nApplying the second boundary condition $\\psi(L) = 0$ at $x = L$:\n$$A \\sin(kL) = 0 \\Rightarrow kL = n\\pi \\Rightarrow k = \\frac{n\\pi}{L} \\quad (n = 1, 2, 3, ...)$$',
            },
            {
              heading: '3. Energy Eigenvalues & Normalized Wave Function',
              content:
                'Equating the two expressions for $k^2$ yields the quantized energy levels:\n$$\\left(\\frac{n\\pi}{L}\\right)^2 = \\frac{2mE_n}{\\hbar^2} \\Rightarrow E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2}$$\nUsing the normalization condition $\\int_0^L |\\psi_n(x)|^2 dx = 1$, we obtain $A = \\sqrt{\\frac{2}{L}}$, so the normalized eigenfunction is:\n$$\\psi_n(x) = \\sqrt{\\frac{2}{L}} \\sin\\left(\\frac{n\\pi x}{L}\\right)$$',
            },
          ],
          conclusion:
            'Thus, the energy of a particle trapped in a 1D potential box is quantized ($E_n \\propto n^2$) and possesses a non-zero minimum zero-point energy $E_1 = \\frac{h^2}{8mL^2}$ for $n = 1$.',
        };
      }

      return {
        verdict: userDraft ? 'Evaluated & Model RGPV Answer Provided' : 'RGPV Textbook Model Answer',
        scoreLabel: `${m}/${m} Marks Format`,
        definitionSection: `**${cleanTopic}** (${subjectCode}) is a fundamental principle in the RGPV B.Tech syllabus. It defines the governing physical/mathematical relationship, boundary conditions, and engineering significance required to solve standard university examination problems on this topic.`,
        formulaBox: '\\text{Governing Relation for } ' + cleanTopic,
        detailedSections: [
          {
            heading: `1. Fundamental Principle & Theoretical Setup of ${cleanTopic}`,
            content: `Consider the standard system configuration associated with **${cleanTopic}**. Under ideal operating and boundary assumptions:\n- All state variables remain continuous and single-valued across the domain.\n- Conservation laws and constitutive relations govern the system response.\n- Standard SI units and sign conventions are maintained throughout the analysis.`,
          },
          {
            heading: '2. Mathematical Formulation & Step-by-Step Derivation',
            content: `Starting from the foundational governing law for **${cleanTopic}**, applying the boundary/initial conditions and simplifying algebraic terms yields the standard analytical expression used in RGPV numericals and theoretical proofs.`,
          },
          {
            heading: '3. Key Engineering Applications & Exam Highlights',
            content: `- Directly applied in designing and analyzing practical engineering systems in **${subjectCode}**.\n- Always draw a neat, properly labeled diagram and highlight final expressions inside a box to secure full ${m}/${m} marks in RGPV semester exams.`,
          },
        ],
        conclusion: `Hence, **${cleanTopic}** establishes the complete theoretical and mathematical foundation required for RGPV university examination problems.`,
      };
    }

    async function callGeminiWithRetry(promptText, systemInstructionText, responseSchema = null) {
      const apiKey = '';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const payload = {
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        systemInstruction: { parts: [{ text: systemInstructionText }] },
        generationConfig: {
          temperature: 0.35,
          ...(responseSchema
            ? {
                responseMimeType: 'application/json',
                responseSchema,
              }
            : {}),
        },
      };

      let delay = 700;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
          throw new Error('Empty Gemini response');
        } catch (err) {
          if (attempt === 2) throw err;
          await new Promise((r) => setTimeout(r, delay));
          delay *= 2;
        }
      }
      return null;
    }

    function UniversityWallahLogo({ variant = 'header', darkText = false }) {
      const uid = variant;
      const primaryColor = darkText ? '#1C1917' : '#FFFFFF';
      const goldColor = '#FACC15';
      const goldDeep = '#EAB308';

      if (variant === 'emblem') {
        return (
          <svg viewBox="0 0 130 120" className={variant === 'loader-emblem' ? 'w-16 h-16 sm:w-20 sm:h-20 shrink-0 overflow-visible' : 'w-10 h-10 shrink-0 overflow-visible'} aria-label="UW Emblem">
            <defs>
              <filter id={`uwShadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.45" />
              </filter>
            </defs>
            <g filter={`url(#uwShadow-${uid})`}>
              <path
                d="M 14 68 C 12 36, 36 14, 68 15 L 88 24 L 68 33 L 52 26 C 32 30, 18 47, 14 68 Z"
                fill={primaryColor}
              />
              <path
                d="M 22 66 C 21 42, 41 24, 65 26 C 75 27, 83 31, 89 37 L 83 41 C 78 36, 71 33, 64 32 C 44 31, 28 46, 28 65 C 28 84, 44 99, 64 98 C 72 98, 80 94, 86 89 L 90 93 C 83 100, 73 104, 63 104 C 39 104, 21 88, 22 66 Z"
                fill={goldColor}
              />
              <path
                d="M 18 76 C 24 98, 46 112, 70 109 C 82 107, 92 101, 99 91 C 91 99, 81 103, 69 104 C 48 106, 28 94, 18 76 Z"
                fill={primaryColor}
              />
              <line x1="88" y1="24" x2="88" y2="39" stroke={goldDeep} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 85 39 L 91 39 L 93 51 L 83 51 Z" fill={goldColor} />
              <text
                x="30"
                y="76"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="900"
                fontSize="50"
                fill={primaryColor}
              >
                U
              </text>
              <path
                d="M 65 56 C 82 43, 108 44, 113 64 C 114 68, 113 72, 111 75 C 112 69, 111 63, 107 59 C 99 51, 80 51, 65 56 Z"
                fill={primaryColor}
              />
              <text
                x="56"
                y="94"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="900"
                fontSize="48"
                fill={goldColor}
              >
                W
              </text>
            </g>
          </svg>
        );
      }

      const heightClass =
        variant === 'banner'
          ? 'h-16 sm:h-20 w-auto max-w-full'
          : variant === 'loader'
          ? 'h-14 sm:h-16 w-auto max-w-[90vw]'
          : 'h-9 sm:h-11 w-auto';

      return (
        <svg
          viewBox="0 0 470 126"
          className={`${heightClass} shrink-0 select-none overflow-visible`}
          aria-label="University Wallah"
        >
          <defs>
            <filter id={`uwBannerShadow-${uid}`} x="-10%" y="-15%" width="125%" height="135%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.38" />
            </filter>
          </defs>
          <g filter={`url(#uwBannerShadow-${uid})`}>
            <path
              d="M 14 70 C 12 37, 37 14, 70 15 L 91 25 L 70 34 L 53 27 C 32 31, 18 48, 14 70 Z"
              fill={primaryColor}
            />
            <path
              d="M 22 68 C 21 43, 42 25, 67 27 C 77 28, 85 32, 91 38 L 85 42 C 80 37, 73 34, 65 33 C 45 32, 28 47, 28 67 C 28 87, 45 102, 65 101 C 74 101, 82 97, 88 92 L 92 96 C 85 103, 75 107, 64 107 C 40 107, 21 91, 22 68 Z"
              fill={goldColor}
            />
            <path
              d="M 18 79 C 24 101, 47 115, 72 112 C 84 110, 94 104, 102 94 C 93 102, 83 106, 71 107 C 49 109, 28 97, 18 79 Z"
              fill={primaryColor}
            />
            <line x1="91" y1="25" x2="91" y2="41" stroke={goldDeep} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 88 41 L 94 41 L 96 54 L 86 54 Z" fill={goldColor} />
            <text
              x="30"
              y="78"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="900"
              fontSize="52"
              fill={primaryColor}
            >
              U
            </text>
            <path
              d="M 67 58 C 84 44, 111 45, 116 66 C 117 70, 116 74, 114 77 C 115 71, 114 65, 110 61 C 102 53, 82 53, 67 58 Z"
              fill={primaryColor}
            />
            <text
              x="57"
              y="96"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="900"
              fontSize="49"
              fill={goldColor}
            >
              W
            </text>

            <rect x="131" y="22" width="2.4" height="82" rx="1.2" fill={primaryColor} opacity="0.88" />

            <text
              x="148"
              y="56"
              fontFamily="'Inter', Arial Black, sans-serif"
              fontWeight="900"
              fontSize="39"
              letterSpacing="1.5"
              fill={primaryColor}
            >
              UNIVERSITY
            </text>
            <text
              x="148"
              y="97"
              fontFamily="'Inter', Arial Black, sans-serif"
              fontWeight="900"
              fontSize="43"
              letterSpacing="2"
              fill={goldColor}
            >
              WALLAH
            </text>

            <path
              d="M 164 114 C 245 99, 360 100, 444 110 C 360 106, 245 107, 164 114 Z"
              fill={goldColor}
            />
          </g>
        </svg>
      );
    }

    function UniversityWallahGeometricLoader({ visible, compact = false, darkMode = false, onFinished }) {
      const [phase, setPhase] = useState(0);
      const [fadingOut, setFadingOut] = useState(false);

      useEffect(() => {
        if (!visible) {
          setPhase(0);
          setFadingOut(false);
          return;
        }
        setPhase(0);
        setFadingOut(false);

        const t1 = setTimeout(() => setPhase(1), compact ? 220 : 420);
        const t2 = setTimeout(() => setPhase(2), compact ? 460 : 880);
        const tFade = setTimeout(() => setFadingOut(true), compact ? 920 : 1650);
        const tDone = setTimeout(() => {
          if (onFinished) onFinished();
        }, compact ? 1240 : 2050);

        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(tFade);
          clearTimeout(tDone);
        };
      }, [visible, compact]);

      if (!visible) return null;

      const petals = Array.from({ length: 20 }, (_, i) => i * 18);
      const rings = [30, 41, 52];
      const strokeMain = darkMode ? '#F5F5F4' : '#1c1917';

      return (
        <div
          className={`fixed inset-0 z-[70] flex flex-col items-center justify-center ${
            darkMode ? 'bg-[#0B0A09]' : 'bg-[#FAF7F2]'
          } transition-opacity duration-400 ease-out ${
            fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="relative flex flex-col items-center justify-center select-none px-4">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                {/* Stage 0: Atomic Electron Orbits */}
                <g
                  style={{
                    opacity: phase === 0 ? 1 : 0,
                    transform: phase === 0 ? 'scale(1)' : 'scale(0.86)',
                    transformOrigin: '100px 100px',
                    transition: 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <circle cx="100" cy="100" r="7.5" fill={strokeMain} />
                  <g className="animate-uw-spin">
                    <ellipse cx="100" cy="100" rx="54" ry="20" transform="rotate(-28 100 100)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
                    <ellipse cx="100" cy="100" rx="54" ry="20" transform="rotate(28 100 100)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
                    <ellipse cx="100" cy="100" rx="54" ry="20" transform="rotate(90 100 100)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
                    <circle cx="146" cy="75" r="3.8" fill="#ea580c" />
                    <circle cx="58" cy="122" r="3.6" fill={strokeMain} />
                    <circle cx="100" cy="46" r="3.6" fill={strokeMain} />
                  </g>
                </g>

                {/* Stage 1: Planetary Concentric Orbits */}
                <g
                  style={{
                    opacity: phase === 1 ? 1 : 0,
                    transform: phase === 1 ? 'scale(1)' : phase < 1 ? 'scale(0.88)' : 'scale(1.1)',
                    transformOrigin: '100px 100px',
                    transition: 'opacity 440ms cubic-bezier(0.22, 1, 0.36, 1), transform 440ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <circle cx="100" cy="100" r="10.5" fill={strokeMain} />
                  <g className="animate-uw-spin-rev">
                    <circle cx="100" cy="100" r="28" fill="none" stroke={strokeMain} strokeWidth="1.15" />
                    <circle cx="100" cy="100" r="46" fill="none" stroke={strokeMain} strokeWidth="1.15" />
                    <circle cx="100" cy="100" r="64" fill="none" stroke={strokeMain} strokeWidth="1.15" />
                    <circle cx="128" cy="100" r="3.5" fill={strokeMain} />
                    <circle cx="66" cy="68" r="5" fill="#ea580c" />
                    <g transform="translate(145, 55)">
                      <circle cx="0" cy="0" r="5.5" fill={strokeMain} />
                      <ellipse cx="0" cy="0" rx="11" ry="3.2" transform="rotate(-25)" fill="none" stroke={strokeMain} strokeWidth="1.1" />
                    </g>
                  </g>
                </g>

                {/* Stage 2: Pure Geometric Fibonacci Rosette Mandala */}
                <g
                  style={{
                    opacity: phase >= 2 ? 1 : 0,
                    transform: phase >= 2 ? 'scale(1)' : 'scale(0.76)',
                    transformOrigin: '100px 100px',
                    transition: 'opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <g className="animate-uw-spin">
                    {rings.map((radius, rIdx) =>
                      petals.map((deg, pIdx) => {
                        const offsetDeg = deg + (rIdx % 2 === 1 ? 9 : 0);
                        const size = rIdx === 0 ? 5.2 : rIdx === 1 ? 6.6 : 8;
                        return (
                          <g
                            key={`${rIdx}-${pIdx}`}
                            transform={`rotate(${offsetDeg} 100 100) translate(100, ${100 - radius})`}
                          >
                            <rect
                              x={-size / 2}
                              y={-size / 2}
                              width={size}
                              height={size}
                              rx="1.6"
                              transform="rotate(45)"
                              fill={rIdx === 2 && pIdx % 5 === 0 ? '#ea580c' : strokeMain}
                            />
                          </g>
                        );
                      })
                    )}
                  </g>
                  {/* Seamless Compact UW Emblem Nestled Inside Mandala Core */}
                  {/* Seamless Compact UW Emblem Dead-Center Inside Mandala Hollow Core (100, 100) */}
                  <g
                    transform="translate(80.5, 82) scale(0.30)"
                    style={{
                      opacity: phase >= 2 ? 1 : 0,
                      transition: 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) 80ms',
                    }}
                  >
                    <path
                      d="M 14 68 C 12 36, 36 14, 68 15 L 88 24 L 68 33 L 52 26 C 32 30, 18 47, 14 68 Z"
                      fill={strokeMain}
                    />
                    <path
                      d="M 22 66 C 21 42, 41 24, 65 26 C 75 27, 83 31, 89 37 L 83 41 C 78 36, 71 33, 64 32 C 44 31, 28 46, 28 65 C 28 84, 44 99, 64 98 C 72 98, 80 94, 86 89 L 90 93 C 83 100, 73 104, 63 104 C 39 104, 21 88, 22 66 Z"
                      fill="#FACC15"
                    />
                    <path
                      d="M 18 76 C 24 98, 46 112, 70 109 C 82 107, 92 101, 99 91 C 91 99, 81 103, 69 104 C 48 106, 28 94, 18 76 Z"
                      fill={strokeMain}
                    />
                    <line x1="88" y1="24" x2="88" y2="39" stroke="#EAB308" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M 85 39 L 91 39 L 93 51 L 83 51 Z" fill="#FACC15" />
                    <text
                      x="30"
                      y="76"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      fontWeight="900"
                      fontSize="50"
                      fill={strokeMain}
                    >
                      U
                    </text>
                    <path
                      d="M 65 56 C 82 43, 108 44, 113 64 C 114 68, 113 72, 111 75 C 112 69, 111 63, 107 59 C 99 51, 80 51, 65 56 Z"
                      fill={strokeMain}
                    />
                    <text
                      x="56"
                      y="94"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      fontWeight="900"
                      fontSize="48"
                      fill="#FACC15"
                    >
                      W
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      );
    }

    function App() {
      const [isLoggedIn, setIsLoggedIn] = useState(false);
      const [studentName, setStudentName] = useState('');
      const [selectedBranch, setSelectedBranch] = useState('AIML');
      const [selectedYear, setSelectedYear] = useState('1st Year');
      const [selectedSem, setSelectedSem] = useState('1st Sem');

      const [darkMode, setDarkMode] = useState(() => {
        try {
          return localStorage.getItem('uw_dark_mode') === 'true';
        } catch {
          return false;
        }
      });

      const [pageLoader, setPageLoader] = useState({ visible: true, compact: false });
      const pendingActionRef = useRef(null);

      useEffect(() => {
        if (darkMode) {
          document.body.classList.add('dark-theme');
        } else {
          document.body.classList.remove('dark-theme');
        }
        try {
          localStorage.setItem('uw_dark_mode', String(darkMode));
        } catch {}
      }, [darkMode]);

      const triggerTransitionLoader = (compact = true, onAfter = null) => {
        pendingActionRef.current = onAfter;
        setPageLoader({ visible: true, compact });
      };

      const handleLoaderFinished = () => {
        setPageLoader((prev) => ({ ...prev, visible: false }));
        if (typeof pendingActionRef.current === 'function') {
          const fn = pendingActionRef.current;
          pendingActionRef.current = null;
          fn();
        }
      };

      const [selectedSubjectCode, setSelectedSubjectCode] = useState(null);
      const [activeTab, setActiveTab] = useState('weightage');
      const [priorityFilter, setPriorityFilter] = useState('All');
      const [topicSearch, setTopicSearch] = useState('');
      const [expandedUnits, setExpandedUnits] = useState({ 'Unit 01': true });
      const [expandedTopics, setExpandedTopics] = useState({});

      const [completedTopics, setCompletedTopics] = useState({});
      const [customStudyTasks, setCustomStudyTasks] = useState([
        { id: 't-1', title: 'Revise Unit 01 High-Priority Derivations & Formulas', subject: 'General', done: false },
        { id: 't-2', title: 'Solve 2025 RGPV Past Year Paper Questions', subject: 'General', done: false },
      ]);
      const [newTaskInput, setNewTaskInput] = useState('');
      const [newTaskSubject, setNewTaskSubject] = useState('General');

      const [testSubjectCode, setTestSubjectCode] = useState('');
      const [testUnitFilter, setTestUnitFilter] = useState('All');
      const [testQuestionCount, setTestQuestionCount] = useState(4);
      const [activeMockTest, setActiveMockTest] = useState(null);
      const [mockAnswers, setMockAnswers] = useState({});
      const [mockSubmitted, setMockSubmitted] = useState(false);
      const [isGeneratingTest, setIsGeneratingTest] = useState(false);
      const [testHistory, setTestHistory] = useState([]);
      const [mockQuestionAiExplanations, setMockQuestionAiExplanations] = useState({});
      const [loadingMockQuestionId, setLoadingMockQuestionId] = useState(null);

      const [activeQuestionModal, setActiveQuestionModal] = useState(null);
      const [userAnswerDraft, setUserAnswerDraft] = useState('');
      const [isGeneratingAi, setIsGeneratingAi] = useState(false);
      const [aiEvaluation, setAiEvaluation] = useState(null);
      const [showLecturePlayer, setShowLecturePlayer] = useState(false);

      const [doubtMessages, setDoubtMessages] = useState([]);
      const [doubtInput, setDoubtInput] = useState('');
      const [isAskingDoubt, setIsAskingDoubt] = useState(false);

      const modalScrollRef = useRef(null);

      useEffect(() => {
        if (activeQuestionModal) {
          document.body.style.overflow = 'hidden';
          if (modalScrollRef.current) {
            modalScrollRef.current.scrollTop = 0;
          }
        } else {
          document.body.style.overflow = '';
        }
        return () => {
          document.body.style.overflow = '';
        };
      }, [activeQuestionModal]);

      const availableSubjectCodes = useMemo(() => {
        const branchObj = RGPV_BRANCHES.find((b) => b.id === selectedBranch) || RGPV_BRANCHES[0];
        if (selectedYear === '1st Year') {
          const isPhysicsFirst = branchObj.group === 'Physics';
          if (selectedSem === '1st Sem') {
            return isPhysicsFirst
              ? ['BT-201', 'BT-102', 'BT-203', 'BT-204']
              : ['BT-101', 'BT-102', 'BT-103', 'BT-104', 'BT-105'];
          }
          return isPhysicsFirst
            ? ['BT-101', 'BT-202', 'BT-103', 'BT-104', 'BT-105']
            : ['BT-201', 'BT-202', 'BT-203', 'BT-204'];
        }
        if (selectedYear === '2nd Year') {
          return ['CS-303', 'BT-202', 'BT-104'];
        }
        return ['CS-303', 'BT-201', 'BT-102'];
      }, [selectedBranch, selectedYear, selectedSem]);

      useEffect(() => {
        if (availableSubjectCodes.length > 0 && !availableSubjectCodes.includes(testSubjectCode)) {
          setTestSubjectCode(availableSubjectCodes[0]);
        }
      }, [availableSubjectCodes, testSubjectCode]);

      const currentSubject = selectedSubjectCode ? RGPV_SUBJECT_BANK[selectedSubjectCode] || null : null;

      const allQuestionsForSubject = useMemo(() => {
        if (!currentSubject) return [];
        const list = [];
        (currentSubject.papers || []).forEach((p) => {
          (p.questions || []).forEach((q) => {
            list.push({ ...q, session: p.session });
          });
        });
        return list;
      }, [currentSubject]);

      const openQuestionPractice = (qItem, unitName, topicName) => {
        setActiveQuestionModal({
          subjectCode: currentSubject?.code || 'RGPV',
          subjectName: currentSubject?.name || 'RGPV Subject',
          unit: unitName || qItem.unit,
          topicName: topicName || qItem.topic,
          qNo: qItem.qNo,
          marks: qItem.marks,
          session: qItem.session,
          question: qItem.text,
        });
        setUserAnswerDraft('');
        setAiEvaluation(null);
        setShowLecturePlayer(false);
        setDoubtMessages([]);
        setDoubtInput('');
      };

      const handleRunGeminiAnswer = async (mode = 'generate') => {
        if (!activeQuestionModal) return;
        setIsGeneratingAi(true);
        setAiEvaluation(null);

        const schema = {
          type: 'OBJECT',
          properties: {
            verdict: { type: 'STRING' },
            scoreLabel: { type: 'STRING' },
            definitionSection: { type: 'STRING' },
            formulaBox: { type: 'STRING' },
            detailedSections: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  heading: { type: 'STRING' },
                  content: { type: 'STRING' },
                },
                required: ['heading', 'content'],
              },
            },
            conclusion: { type: 'STRING' },
          },
          required: ['verdict', 'scoreLabel', 'definitionSection', 'formulaBox', 'detailedSections', 'conclusion'],
        };

        const sysPrompt =
          'You are an expert RGPV University B.Tech Professor writing a full-marks university exam answer sheet. Always start with a formal Definition & Introduction, provide the key governing equation in clean LaTeX (without \\quad or \\text macros inside equations), then provide 2 to 3 structured textbook derivation/explanation sections using centered $$...$$ equations and bulleted Where: variable lists, and finish with a crisp Conclusion. Never write messy Step 1/Step 2 labels.';

        const userPrompt = `Subject: ${activeQuestionModal.subjectCode} - ${activeQuestionModal.subjectName}
Topic: ${activeQuestionModal.topicName}
Question (${activeQuestionModal.marks} Marks): ${activeQuestionModal.question}
${
  mode === 'evaluate' && userAnswerDraft.trim()
    ? `Student Attempt to Evaluate: "${userAnswerDraft.trim()}". Evaluate the student's attempt fairly in verdict/scoreLabel, then provide the complete full-marks RGPV textbook solution.`
    : `Generate the complete full-marks RGPV university textbook model answer.`
}`;

        try {
          const rawJson = await callGeminiWithRetry(userPrompt, sysPrompt, schema);
          const parsed = JSON.parse(rawJson);
          setAiEvaluation(parsed);
        } catch (err) {
          const fallback = buildTextbookRGPVSolution({
            subjectCode: activeQuestionModal.subjectCode,
            topicName: activeQuestionModal.topicName,
            questionText: activeQuestionModal.question,
            marks: activeQuestionModal.marks,
            userDraft: mode === 'evaluate' ? userAnswerDraft : '',
          });
          setAiEvaluation(fallback);
        } finally {
          setIsGeneratingAi(false);
        }
      };

      const handleAskFollowUp = async (presetPrompt) => {
        const query = (presetPrompt || doubtInput).trim();
        if (!query || !activeQuestionModal || isAskingDoubt) return;
        setDoubtMessages((prev) => [...prev, { role: 'user', text: query }]);
        if (!presetPrompt) setDoubtInput('');
        setIsAskingDoubt(true);

        try {
          const sysPrompt =
            'You are an RGPV B.Tech mentor helping a student with a follow-up question on an exam topic. Reply concisely, clearly, and use clean $...$ math notation.';
          const prompt = `Context Question (${activeQuestionModal.subjectCode} - ${activeQuestionModal.topicName}): ${activeQuestionModal.question}\nStudent Follow-Up Request: ${query}`;
          const reply = await callGeminiWithRetry(prompt, sysPrompt, null);
          setDoubtMessages((prev) => [...prev, { role: 'ai', text: reply }]);
        } catch (err) {
          setDoubtMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              text: `**Quick Revision Note (${toProfessionalTopicTitle(
                activeQuestionModal.topicName
              )}):** Focus on writing the formal definition, neat labeled diagram, governing equation, boundary conditions, and boxed final formula for full ${
                activeQuestionModal.marks
              } marks in RGPV exams.`,
            },
          ]);
        } finally {
          setIsAskingDoubt(false);
        }
      };

      const handleGenerateGeminiMockTest = async () => {
        const sub = RGPV_SUBJECT_BANK[testSubjectCode] || currentSubject || RGPV_SUBJECT_BANK[availableSubjectCodes[0]];
        if (!sub) return;
        setIsGeneratingTest(true);
        setActiveMockTest(null);
        setMockAnswers({});
        setMockSubmitted(false);
        setMockQuestionAiExplanations({});
        setLoadingMockQuestionId(null);

        const unitsText = sub.units
          .filter((u) => testUnitFilter === 'All' || u.unit === testUnitFilter)
          .map((u) => `${u.unit} (${u.title}): ${u.topics.map((t) => t.name).join(', ')}`)
          .join('\n');

        const schema = {
          type: 'OBJECT',
          properties: {
            questions: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  unit: { type: 'STRING' },
                  question: { type: 'STRING' },
                  options: { type: 'ARRAY', items: { type: 'STRING' } },
                  correctIdx: { type: 'INTEGER' },
                  explanation: { type: 'STRING' },
                },
                required: ['unit', 'question', 'options', 'correctIdx', 'explanation'],
              },
            },
          },
          required: ['questions'],
        };

        try {
          const prompt = `Create ${testQuestionCount} conceptual RGPV B.Tech university exam multiple-choice test questions for ${sub.code} (${sub.name}) covering:\n${unitsText}\nEach question must have 4 options and correctIdx (0-3). IMPORTANT: Always write all mathematical equations, derivatives, integrals, and vector operators using proper LaTeX wrapped in $...$ (for example: $\\nabla \\cdot \\mathbf{B} = 0$, $\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}$, $\\frac{\\rho}{\\varepsilon_0}$), NEVER plain ASCII like "div B" or "dB/dt".`;
          const raw = await callGeminiWithRetry(
            prompt,
            'You are an RGPV University examiner creating accurate conceptual engineering exam questions with proper $...$ LaTeX mathematical equations.',
            schema
          );
          const parsed = JSON.parse(raw);
          const formatted = (parsed.questions || []).slice(0, testQuestionCount).map((q, i) => ({
            id: `ai-q-${i}`,
            unit: q.unit || 'Unit 01',
            marks: 7,
            question: q.question,
            options: (q.options || []).slice(0, 4),
            correctIdx: typeof q.correctIdx === 'number' ? q.correctIdx : 0,
            explanation: q.explanation || '',
          }));
          if (formatted.length > 0) {
            setActiveMockTest(formatted);
          } else {
            throw new Error('No questions returned');
          }
        } catch (err) {
          const pool = [];
          sub.units.forEach((u) => {
            if (testUnitFilter !== 'All' && u.unit !== testUnitFilter) return;
            u.topics.forEach((t) => {
              pool.push({
                id: `${u.unit}-${t.name}`,
                unit: u.unit,
                marks: 7,
                question: `In RGPV ${sub.code}, which statement accurately describes ${toProfessionalTopicTitle(
                  t.name
                )}?`,
                options: [
                  `Combines formal physical/mathematical definition, governing equation, and boundary conditions for ${toProfessionalTopicTitle(
                    t.name
                  )}`,
                  `Applies only when all system variables are zero`,
                  `Is independent of boundary and initial conditions`,
                  `Violates conservation of energy and momentum`,
                ],
                correctIdx: 0,
                explanation: `RGPV full-marks solutions for ${toProfessionalTopicTitle(
                  t.name
                )} require stating the governing equation and boundary conditions.`,
              });
            });
          });
          setActiveMockTest(pool.slice(0, testQuestionCount));
        } finally {
          setIsGeneratingTest(false);
        }
      };

      const handleExplainMockQuestionWithAi = async (tq, subjectLabel) => {
        if (!tq || loadingMockQuestionId === tq.id) return;
        setLoadingMockQuestionId(tq.id);
        try {
          const correctOptionText = tq.options?.[tq.correctIdx] || '';
          const sysPrompt =
            'You are an RGPV B.Tech Professor. Provide a clear, concise, exam-oriented step-by-step explanation for this test question using clean $...$ math formatting.';
          const prompt = `Subject: ${subjectLabel} (${tq.unit})\nQuestion: ${tq.question}\nCorrect Option: ${correctOptionText}\nProvide a clear step-by-step explanation of why this option is correct and the key formula/concept involved.`;
          const reply = await callGeminiWithRetry(prompt, sysPrompt, null);
          setMockQuestionAiExplanations((prev) => ({
            ...prev,
            [tq.id]: reply || tq.explanation,
          }));
        } catch (err) {
          setMockQuestionAiExplanations((prev) => ({
            ...prev,
            [tq.id]:
              tq.explanation ||
              `Correct Answer: ${tq.options?.[tq.correctIdx]}. Review the governing definition, formula, and boundary conditions for ${tq.unit}.`,
          }));
        } finally {
          setLoadingMockQuestionId(null);
        }
      };

      const renderThemeToggleButton = () => (
        <button
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label="Toggle Dark Mode"
          className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer ${
            darkMode
              ? 'bg-stone-800 hover:bg-stone-700 border-amber-400/40 text-amber-300 shadow-[0_0_15px_rgba(251,146,60,0.2)]'
              : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-amber-200'
          }`}
        >
          {darkMode ? (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5 text-amber-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
              <span>Light</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5 text-amber-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
              <span>Dark</span>
            </>
          )}
        </button>
      );

      const renderStudyPlanView = () => {
        const doneTasks = customStudyTasks.filter((t) => t.done).length;
        return (
          <div className="mt-4 space-y-5">
            <div className="bg-white rounded-3xl border border-amber-200 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-black text-stone-900">
                    My Personal Study Plan & Daily Tasks
                  </h2>
                  <p className="text-xs text-stone-600">
                    Add your own study goals, derivations to practice, or revision targets and check them off.
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-black">
                  {doneTasks}/{customStudyTasks.length} Tasks Completed
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newTaskInput.trim()) return;
                  setCustomStudyTasks((prev) => [
                    {
                      id: `task-${Date.now()}`,
                      title: newTaskInput.trim(),
                      subject: newTaskSubject,
                      done: false,
                    },
                    ...prev,
                  ]);
                  setNewTaskInput('');
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <select
                  value={newTaskSubject}
                  onChange={(e) => setNewTaskSubject(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-stone-300 text-xs font-bold bg-white"
                >
                  <option value="General">General</option>
                  {availableSubjectCodes.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newTaskInput}
                  onChange={(e) => setNewTaskInput(e.target.value)}
                  placeholder="Add your study task (e.g., Practice Schrodinger 1D Box derivation)..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  + Add Task
                </button>
              </form>

              <div className="space-y-2">
                {customStudyTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3"
                  >
                    <label className="flex items-center gap-2.5 text-xs sm:text-sm cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() =>
                          setCustomStudyTasks((prev) =>
                            prev.map((item) =>
                              item.id === task.id ? { ...item, done: !item.done } : item
                            )
                          )
                        }
                        className="w-4 h-4 accent-orange-600 rounded"
                      />
                      <span className="px-2 py-0.5 rounded-md bg-stone-900 text-white text-[10px] font-black">
                        {task.subject}
                      </span>
                      <span
                        className={
                          task.done ? 'line-through text-stone-400 font-medium' : 'font-bold text-stone-900'
                        }
                      >
                        {task.title}
                      </span>
                    </label>
                    <button
                      onClick={() =>
                        setCustomStudyTasks((prev) => prev.filter((item) => item.id !== task.id))
                      }
                      className="text-xs font-bold text-stone-400 hover:text-red-600 px-2 py-1 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {(currentSubject ? [currentSubject] : availableSubjectCodes.map((c) => RGPV_SUBJECT_BANK[c]).filter(Boolean)).map(
              (sub) => (
                <div
                  key={sub.code}
                  className="bg-white rounded-3xl border border-amber-200 p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black text-stone-900">
                      {sub.code} — {sub.name} Syllabus Checklist
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold">
                      {sub.units.reduce(
                        (a, u) =>
                          a + u.topics.filter((t) => completedTopics[`${sub.code}::${t.name}`]).length,
                        0
                      )}
                      /{sub.units.reduce((a, u) => a + u.topics.length, 0)} Topics
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {sub.units.map((u) => (
                      <div
                        key={u.unit}
                        className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2"
                      >
                        <div className="text-xs font-black text-orange-800">
                          {u.unit} — {u.title}
                        </div>
                        {u.topics.map((t) => {
                          const key = `${sub.code}::${t.name}`;
                          const checked = !!completedTopics[key];
                          return (
                            <label
                              key={t.name}
                              className="flex items-start gap-2 text-xs text-stone-800 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setCompletedTopics((prev) => ({ ...prev, [key]: !prev[key] }))
                                }
                                className="mt-0.5 accent-orange-600"
                              />
                              <span className={checked ? 'line-through text-stone-400' : 'font-medium'}>
                                {toProfessionalTopicTitle(t.name)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        );
      };

      const renderGeminiTestView = () => {
        const activeSub =
          RGPV_SUBJECT_BANK[testSubjectCode] ||
          currentSubject ||
          RGPV_SUBJECT_BANK[availableSubjectCodes[0]];

        return (
          <div className="mt-4 bg-white rounded-3xl border border-amber-200 p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-black text-stone-900">
                  Gemini AI Subject-Wise Test Generator
                </h2>
                <p className="text-xs text-stone-600">
                  Select any subject and unit to generate a fresh RGPV exam test powered by Gemini AI.
                </p>
              </div>
              {activeMockTest && (
                <button
                  onClick={() => {
                    setActiveMockTest(null);
                    setMockSubmitted(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 cursor-pointer"
                >
                  ← Change Subject / Unit
                </button>
              )}
            </div>

            {!activeMockTest ? (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Subject</label>
                    <select
                      value={activeSub?.code || ''}
                      onChange={(e) => {
                        setTestSubjectCode(e.target.value);
                        setTestUnitFilter('All');
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white"
                    >
                      {availableSubjectCodes.map((code) => {
                        const s = RGPV_SUBJECT_BANK[code];
                        if (!s) return null;
                        return (
                          <option key={code} value={code}>
                            {s.code} — {s.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Unit Scope</label>
                    <select
                      value={testUnitFilter}
                      onChange={(e) => setTestUnitFilter(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white"
                    >
                      <option value="All">All 5 Units (Full Syllabus)</option>
                      {(activeSub?.units || []).map((u) => (
                        <option key={u.unit} value={u.unit}>
                          {u.unit} — {u.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Questions</label>
                    <select
                      value={testQuestionCount}
                      onChange={(e) => setTestQuestionCount(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white"
                    >
                      <option value={3}>3 Questions (21 Marks)</option>
                      <option value={4}>4 Questions (28 Marks)</option>
                      <option value={5}>5 Questions (35 Marks)</option>
                      <option value={10}>Full Paper (10 Questions • 70 Marks)</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleGenerateGeminiMockTest}
                  disabled={isGeneratingTest}
                  className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingTest
                    ? 'Gemini AI is generating your test...'
                    : '✨ Generate Test with Gemini AI'}
                </button>

                {isGeneratingTest && (
                  <div className="p-6 rounded-2xl bg-white border border-sky-200/90 shadow-sm flex flex-col items-center justify-center text-center space-y-3 animate-fade-up">
                    <div className="relative w-24 h-24 rounded-3xl bg-white flex items-center justify-center">
                      <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-teal-300/35 via-sky-300/35 to-blue-400/35 blur-xl animate-galaxy-flash pointer-events-none" />
                      <svg viewBox="0 0 100 100" className="relative w-20 h-20 overflow-visible">
                        <defs>
                          <linearGradient id="galaxyMainGradTest" x1="15%" y1="10%" x2="85%" y2="90%">
                            <stop offset="0%" stopColor="#14B8A6" />
                            <stop offset="50%" stopColor="#0EA5E9" />
                            <stop offset="100%" stopColor="#3B82F6" />
                          </linearGradient>
                          <linearGradient id="galaxyClusterGrad1Test" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#38BDF8" />
                            <stop offset="100%" stopColor="#2563EB" />
                          </linearGradient>
                          <linearGradient id="galaxyClusterGrad2Test" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#60A5FA" />
                            <stop offset="100%" stopColor="#4F46E5" />
                          </linearGradient>
                        </defs>
                        <path
                          className="animate-galaxy-tiny"
                          fill="#93C5FD"
                          d="M 18 16 Q 18 24 26 24 Q 18 24 18 32 Q 18 24 10 24 Q 18 24 18 16 Z"
                        />
                        <path
                          className="animate-galaxy-main"
                          fill="url(#galaxyMainGradTest)"
                          d="M 46 14 Q 46 38 70 38 Q 46 38 46 62 Q 46 38 22 38 Q 46 38 46 14 Z"
                        />
                        <path
                          className="animate-galaxy-cluster-a"
                          fill="url(#galaxyClusterGrad1Test)"
                          d="M 60 56 Q 60 71 75 71 Q 60 71 60 86 Q 60 71 45 71 Q 60 71 60 56 Z"
                        />
                        <path
                          className="animate-galaxy-cluster-b"
                          fill="url(#galaxyClusterGrad2Test)"
                          d="M 80 46 Q 80 58 92 58 Q 80 58 80 70 Q 80 58 68 58 Q 80 58 80 46 Z"
                        />
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-black bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 bg-clip-text text-transparent">
                        Gemini AI is crafting your RGPV mock test...
                      </div>
                      <div className="text-xs text-stone-500">
                        Selecting high-weightage questions, formulas & concept checks
                      </div>
                    </div>
                  </div>
                )}

                {testHistory.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-stone-100">
                    <div className="text-xs font-black text-stone-700">Completed AI Test Scores</div>
                    {testHistory.map((h, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-stone-900">
                          {h.subject} ({h.scope})
                        </span>
                        <span className="font-black text-emerald-700">
                          Score: {h.score}/{h.total} Marks
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {activeMockTest.map((tq, qIdx) => (
                  <div
                    key={tq.id}
                    className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2.5"
                  >
                    <div className="text-xs font-bold text-orange-800">
                      Question {qIdx + 1} • {tq.unit} [{tq.marks} Marks]
                    </div>
                    <div className="text-sm font-bold text-stone-900">
                      <MathRichText text={tq.question} inline />
                    </div>
                    <div className="space-y-1.5">
                      {tq.options.map((opt, oIdx) => {
                        const chosen = mockAnswers[tq.id] === oIdx;
                        const isRight = mockSubmitted && tq.correctIdx === oIdx;
                        const isWrong = mockSubmitted && chosen && tq.correctIdx !== oIdx;
                        return (
                          <button
                            key={oIdx}
                            disabled={mockSubmitted}
                            onClick={() =>
                              setMockAnswers((prev) => ({ ...prev, [tq.id]: oIdx }))
                            }
                            className={`w-full text-left p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition ${
                              isRight
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                                : isWrong
                                ? 'bg-red-100 border-red-400 text-red-900'
                                : chosen
                                ? 'bg-orange-100 border-orange-500 text-orange-950 font-bold'
                                : 'bg-white border-stone-200 hover:bg-amber-50'
                            }`}
                          >
                            <MathRichText text={opt} inline />
                          </button>
                        );
                      })}
                    </div>

                    {mockSubmitted && (
                      <div className="space-y-2 pt-1">
                        {tq.explanation && (
                          <div className="p-2.5 rounded-xl bg-white border border-emerald-200 text-xs text-stone-700">
                            <strong className="text-emerald-800">Quick Key: </strong>
                            <MathRichText text={tq.explanation} inline />
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            onClick={() =>
                              handleExplainMockQuestionWithAi(
                                tq,
                                `${activeSub?.code || 'RGPV'} — ${activeSub?.name || ''}`
                              )
                            }
                            disabled={loadingMockQuestionId === tq.id}
                            className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            {loadingMockQuestionId === tq.id
                              ? 'Generating AI Explanation...'
                              : mockQuestionAiExplanations[tq.id]
                              ? '↻ Regenerate AI Explanation'
                              : '✨ AI Explanation'}
                          </button>
                        </div>

                        {loadingMockQuestionId === tq.id && (
                          <div className="p-4 rounded-2xl bg-white border border-sky-200/90 flex items-center gap-3 animate-fade-up">
                            <svg viewBox="0 0 100 100" className="w-10 h-10 shrink-0 overflow-visible">
                              <path
                                className="animate-galaxy-tiny"
                                fill="#93C5FD"
                                d="M 18 16 Q 18 24 26 24 Q 18 24 18 32 Q 18 24 10 24 Q 18 24 18 16 Z"
                              />
                              <path
                                className="animate-galaxy-main"
                                fill="#0EA5E9"
                                d="M 46 14 Q 46 38 70 38 Q 46 38 46 62 Q 46 38 22 38 Q 46 38 46 14 Z"
                              />
                              <path
                                className="animate-galaxy-cluster-a"
                                fill="#2563EB"
                                d="M 60 56 Q 60 71 75 71 Q 60 71 60 86 Q 60 71 45 71 Q 60 71 60 56 Z"
                              />
                              <path
                                className="animate-galaxy-cluster-b"
                                fill="#4F46E5"
                                d="M 80 46 Q 80 58 92 58 Q 80 58 80 70 Q 80 58 68 58 Q 80 58 80 46 Z"
                              />
                            </svg>
                            <div className="text-xs font-black bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 bg-clip-text text-transparent">
                              Gemini AI is writing step-by-step explanation...
                            </div>
                          </div>
                        )}

                        {mockQuestionAiExplanations[tq.id] && loadingMockQuestionId !== tq.id && (
                          <div className="p-3.5 rounded-2xl bg-white border border-orange-200 space-y-1.5 animate-fade-up">
                            <div className="text-[11px] font-black uppercase tracking-wider text-orange-700">
                              ✨ Gemini AI Step-by-Step Explanation
                            </div>
                            <MathRichText text={mockQuestionAiExplanations[tq.id]} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {!mockSubmitted ? (
                  <button
                    onClick={() => {
                      setMockSubmitted(true);
                      const earned = activeMockTest.reduce(
                        (acc, q) => acc + (mockAnswers[q.id] === q.correctIdx ? q.marks : 0),
                        0
                      );
                      const maxMarks = activeMockTest.reduce((acc, q) => acc + q.marks, 0);
                      setTestHistory((prev) => [
                        {
                          subject: `${activeSub?.code} — ${activeSub?.name}`,
                          scope: testUnitFilter,
                          score: earned,
                          total: maxMarks,
                        },
                        ...prev,
                      ]);
                    }}
                    className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-black cursor-pointer"
                  >
                    Submit Test & View Score
                  </button>
                ) : (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-black text-emerald-950">
                      Final Score:{' '}
                      {activeMockTest.reduce(
                        (acc, q) => acc + (mockAnswers[q.id] === q.correctIdx ? q.marks : 0),
                        0
                      )}{' '}
                      / {activeMockTest.reduce((acc, q) => acc + q.marks, 0)} Marks
                    </div>
                    <button
                      onClick={handleGenerateGeminiMockTest}
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Generate New AI Test
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      };

      const renderProfileView = () => {
        const branchInfo = RGPV_BRANCHES.find((b) => b.id === selectedBranch);
        return (
          <div className="mt-4 bg-white rounded-3xl border border-amber-200 p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-13 h-13 p-1.5 rounded-2xl bg-[#1C1917] border border-amber-400/40 flex items-center justify-center shadow-sm">
                  <UniversityWallahLogo variant="emblem" darkText={false} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-stone-900">{studentName}</h2>
                  <p className="text-xs font-bold text-orange-700">
                    Branch: {branchInfo?.name || selectedBranch} • {selectedYear} ({selectedSem})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer"
              >
                Edit Profile / Branch
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xl font-black text-orange-700">
                  {Object.values(completedTopics).filter(Boolean).length}
                </div>
                <div className="text-[11px] font-bold text-stone-600">Topics Completed</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xl font-black text-stone-900">{testHistory.length}</div>
                <div className="text-[11px] font-bold text-stone-600">AI Tests Taken</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xl font-black text-emerald-700">
                  {customStudyTasks.filter((t) => t.done).length}/{customStudyTasks.length}
                </div>
                <div className="text-[11px] font-bold text-stone-600">Study Tasks Done</div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-black text-stone-800 uppercase tracking-wider">
                Subject-Wise Preparation Progress
              </div>
              {availableSubjectCodes.map((code) => {
                const sub = RGPV_SUBJECT_BANK[code];
                if (!sub) return null;
                const total = sub.units.reduce((a, u) => a + u.topics.length, 0);
                const done = sub.units.reduce(
                  (a, u) => a + u.topics.filter((t) => completedTopics[`${code}::${t.name}`]).length,
                  0
                );
                const pct = Math.round((done / Math.max(1, total)) * 100);
                return (
                  <div
                    key={code}
                    className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-stone-900">
                        {sub.code} — {sub.name}
                      </span>
                      <span className="font-bold text-orange-700">
                        {done}/{total} Topics ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                      <div
                        className="h-full bg-orange-600 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      };

      const renderBottomNav = (insideSubject = false) => {
        const tabs = insideSubject
          ? [
              {
                id: 'pyqs',
                label: 'Session PYQs',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                ),
              },
              {
                id: 'weightage',
                label: 'Weightage',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                ),
              },
              {
                id: 'planner',
                label: 'Study Plan',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                id: 'test',
                label: 'AI Test',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                ),
              },
              {
                id: 'profile',
                label: 'Profile',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                ),
              },
            ]
          : [
              {
                id: 'weightage',
                label: 'Subjects',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                ),
              },
              {
                id: 'planner',
                label: 'Study Plan',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                id: 'test',
                label: 'AI Test',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                ),
              },
              {
                id: 'profile',
                label: 'Profile',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                ),
              },
            ];

        return (
          <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-amber-200 px-2 sm:px-4 py-1.5 shadow-lg">
            <div
              className={`max-w-2xl mx-auto grid ${
                insideSubject ? 'grid-cols-5' : 'grid-cols-4'
              } gap-1`}
            >
              {tabs.map((tab) => {
                const isActive =
                  activeTab === tab.id ||
                  (!insideSubject && tab.id === 'weightage' && activeTab === 'pyqs');
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      if (tab.id !== activeTab) {
                        triggerTransitionLoader(true, () => setActiveTab(tab.id));
                      }
                    }}
                    className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-xs font-black transition cursor-pointer ${
                      isActive
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'text-stone-600 hover:bg-amber-50'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        );
      };

      if (!isLoggedIn) {
        return (
          <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            <UniversityWallahGeometricLoader
              visible={pageLoader.visible}
              compact={pageLoader.compact}
              darkMode={darkMode}
              onFinished={handleLoaderFinished}
            />

            {/* Ambient Decorative Glow Orbs */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-orange-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl" />

            <div
              className={`relative z-10 w-full max-w-4xl rounded-[2rem] border border-amber-200/90 bg-white shadow-2xl overflow-hidden grid lg:grid-cols-12 transition-opacity duration-300 ${
                pageLoader.visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {/* Left Showcase Hero Panel */}
              <div className="lg:col-span-5 bg-[#161412] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full bg-orange-600/20 blur-2xl" />
                <div className="pointer-events-none absolute top-10 -left-10 w-40 h-40 rounded-full bg-amber-400/10 blur-2xl" />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-amber-300 text-[11px] font-extrabold tracking-wide">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      RGPV B.Tech Hub
                    </span>
                  </div>

                  <div className="py-1">
                    <UniversityWallahLogo variant="banner" darkText={false} />
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug">
                      A place you find all your study needs
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                      Master RGPV semester exams with unit-wise PYQ weightage, textbook derivations, Gemini AI evaluation &amp; custom mock tests.
                    </p>
                  </div>
                </div>

                {/* Feature Highlights */}
                <div className="relative mt-6 pt-5 border-t border-stone-800/90 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 text-amber-300 flex items-center justify-center text-xs font-black shrink-0">
                      PYQ
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-100">Unit-Wise Weightage &amp; Trends</div>
                      <div className="text-[11px] text-stone-400">High-frequency RGPV exam topics</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 flex items-center justify-center text-xs font-black shrink-0">
                      AI
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-100">Gemini Textbook Solutions &amp; Tests</div>
                      <div className="text-[11px] text-stone-400">Step-by-step derivations &amp; instant mock tests</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center text-xs font-black shrink-0">
                      70M
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-100">Smart Planner &amp; Video Lectures</div>
                      <div className="text-[11px] text-stone-400">Track syllabus progress across all units</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Student Login Form */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-orange-600">
                      Student Portal Access
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-stone-900 mt-0.5">
                      Welcome Back, Engineer
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Personalize your branch &amp; semester dashboard in seconds
                    </p>
                  </div>
                  {renderThemeToggleButton()}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!studentName.trim()) return;
                    triggerTransitionLoader(true, () => setIsLoggedIn(true));
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                      Student Full Name
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3.5 flex items-center text-stone-400 pointer-events-none">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                      </span>
                      <input
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl border border-stone-300 text-sm font-semibold focus:outline-none focus:border-orange-500 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                      Engineering Branch
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {RGPV_BRANCHES.map((b) => {
                        const active = selectedBranch === b.id;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setSelectedBranch(b.id)}
                            className={`px-2.5 py-2 rounded-xl border text-left transition cursor-pointer ${
                              active
                                ? 'bg-orange-600 border-orange-600 text-white shadow-xs'
                                : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-orange-400'
                            }`}
                          >
                            <div className="text-xs font-black leading-tight">{b.id}</div>
                            <div
                              className={`text-[10px] truncate mt-0.5 ${
                                active ? 'text-amber-100' : 'text-stone-500'
                              }`}
                            >
                              {b.name.replace(/\s*\([^)]*\)/, '')}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                        Academic Year
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {Object.keys(SEMESTERS_BY_YEAR).map((yr) => {
                          const active = selectedYear === yr;
                          return (
                            <button
                              key={yr}
                              type="button"
                              onClick={() => {
                                setSelectedYear(yr);
                                setSelectedSem(SEMESTERS_BY_YEAR[yr][0]);
                              }}
                              className={`py-2 px-2.5 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                                active
                                  ? 'bg-stone-900 border-stone-900 text-amber-300 shadow-2xs'
                                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-orange-400'
                              }`}
                            >
                              {yr}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                        Semester
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(SEMESTERS_BY_YEAR[selectedYear] || ['1st Sem']).map((sem) => {
                          const active = selectedSem === sem;
                          return (
                            <button
                              key={sem}
                              type="button"
                              onClick={() => setSelectedSem(sem)}
                              className={`py-2 px-2.5 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                                active
                                  ? 'bg-stone-900 border-stone-900 text-amber-300 shadow-2xs'
                                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-orange-400'
                              }`}
                            >
                              {sem}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-black text-sm tracking-wide shadow-lg shadow-orange-600/25 transition transform active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Login</span>
                    <span className="text-base leading-none">→</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        );
      }

      if (!currentSubject) {
        return (
          <div className="min-h-screen bg-[#FAF7F2] text-stone-900 pb-24">
            <UniversityWallahGeometricLoader
              visible={pageLoader.visible}
              compact={pageLoader.compact}
              darkMode={darkMode}
              onFinished={handleLoaderFinished}
            />
            <div
              className={`transition-opacity duration-300 ${
                pageLoader.visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <header className="sticky top-0 z-30 bg-[#1C1917] text-white px-4 py-2.5 shadow-md border-b border-stone-800">
                <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <UniversityWallahLogo variant="header-home" darkText={false} />
                    <div className="hidden sm:block border-l border-stone-700 pl-3">
                      <div className="font-extrabold text-xs text-amber-300 leading-tight">
                        RGPV PYQ Planner
                      </div>
                      <div className="text-[11px] text-stone-300">
                        {selectedYear} • {selectedSem} • {studentName}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {renderThemeToggleButton()}
                    <button
                      onClick={() => setIsLoggedIn(false)}
                      className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs font-bold text-amber-200 cursor-pointer"
                    >
                      {selectedBranch} • {selectedSem} ✎
                    </button>
                  </div>
                </div>
              </header>

              <div className="max-w-3xl mx-auto px-4 pt-6 space-y-4">
                {(activeTab === 'weightage' || activeTab === 'pyqs') && (
                  <>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black text-stone-900">
                        Select Your Subject
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                        Tap any subject below to explore Unit-Wise Weightage, Solved PYQs & Revision Plan
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      {availableSubjectCodes.map((code, idx) => {
                        const sub = RGPV_SUBJECT_BANK[code];
                        if (!sub) return null;
                        const totalTopics = sub.units.reduce((acc, u) => acc + u.topics.length, 0);
                        return (
                          <button
                            key={code}
                            onClick={() => {
                              triggerTransitionLoader(true, () => {
                                setSelectedSubjectCode(code);
                                setActiveTab('weightage');
                                setExpandedUnits({ 'Unit 01': true });
                              });
                            }}
                            className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white border border-amber-200 hover:border-orange-500 hover:bg-amber-50/40 shadow-xs transition flex items-center justify-between gap-4 cursor-pointer group"
                          >
                            <div className="flex items-start sm:items-center gap-3.5">
                              <div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-800 group-hover:bg-orange-600 group-hover:text-white font-black text-sm flex items-center justify-center shrink-0 transition">
                                0{idx + 1}
                              </div>
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="px-2.5 py-0.5 rounded-md bg-stone-900 text-white text-[11px] font-black">
                                    {sub.code}
                                  </span>
                                  <span className="text-xs font-bold text-orange-700">
                                    {sub.units.length} Units • {totalTopics} Key Topics • {sub.credits} Credits
                                  </span>
                                </div>
                                <div className="text-base sm:text-lg font-black text-stone-900 group-hover:text-orange-700 transition">
                                  {sub.name}
                                </div>
                              </div>
                            </div>
                            <span className="px-3.5 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold whitespace-nowrap shadow-2xs">
                              Open →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {activeTab === 'planner' && renderStudyPlanView()}
                {activeTab === 'test' && renderGeminiTestView()}
                {activeTab === 'profile' && renderProfileView()}
              </div>

              {renderBottomNav(false)}
            </div>
          </div>
        );
      }

      const activeLecture = activeQuestionModal
        ? findBestRGPVLecture(activeQuestionModal.subjectCode, activeQuestionModal.topicName)
        : null;

      return (
        <div className="min-h-screen bg-[#FAF7F2] text-stone-900 pb-24">
          <UniversityWallahGeometricLoader
            visible={pageLoader.visible}
            compact={pageLoader.compact}
            darkMode={darkMode}
            onFinished={handleLoaderFinished}
          />
          <div
            className={`transition-opacity duration-300 ${
              pageLoader.visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <header className="sticky top-0 z-30 bg-[#1C1917] text-white px-4 py-2.5 shadow-md border-b border-stone-800">
              <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <UniversityWallahLogo variant="header-sub" darkText={false} />
                  <div className="hidden sm:block border-l border-stone-700 pl-3">
                    <div className="font-extrabold text-xs text-amber-300 leading-tight">
                      RGPV PYQ Planner
                    </div>
                    <div className="text-[11px] text-stone-300">
                      {selectedYear} • {selectedSem} • {studentName}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {renderThemeToggleButton()}
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs font-bold text-amber-200 cursor-pointer"
                  >
                    {selectedBranch} • {selectedSem} ✎
                  </button>
                </div>
              </div>
            </header>

            <div className="max-w-6xl mx-auto px-4 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <button
                  onClick={() => {
                    triggerTransitionLoader(true, () => setSelectedSubjectCode(null));
                  }}
                  className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer"
                >
                  ← All Subjects
                </button>
                <div className="px-3.5 py-1.5 rounded-xl bg-orange-100 text-orange-900 text-xs font-black">
                  {currentSubject.code} — {currentSubject.name}
                </div>
              </div>

              {activeTab === 'weightage' && (
                <div className="mt-4 bg-white rounded-3xl border border-amber-200 p-4 sm:p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-stone-900">
                        Unit-Wise Topic Weightage & Past RGPV Questions
                      </h2>
                      <p className="text-xs text-stone-500">
                        Expand any unit to view high-frequency topics and solve previous year questions
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {['All', 'High', 'Medium'].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setPriorityFilter(lvl)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            priorityFilter === lvl
                              ? 'bg-stone-900 text-white'
                              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Search topic in units..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-orange-500"
                  />

                  <div className="space-y-4">
                    {currentSubject.units.map((u) => {
                      const isUnitOpen = !!expandedUnits[u.unit];
                      const filteredTopics = u.topics.filter((t) => {
                        const matchPrio = priorityFilter === 'All' || t.priority === priorityFilter;
                        const matchQuery =
                          !topicSearch.trim() ||
                          t.name.toLowerCase().includes(topicSearch.toLowerCase());
                        return matchPrio && matchQuery;
                      });

                      if (filteredTopics.length === 0) return null;

                      return (
                        <div
                          key={u.unit}
                          className="rounded-2xl border border-amber-200/90 bg-[#FFFDF9] overflow-hidden"
                        >
                          <button
                            onClick={() =>
                              setExpandedUnits((prev) => ({ ...prev, [u.unit]: !prev[u.unit] }))
                            }
                            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-amber-50/60 transition cursor-pointer"
                          >
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-md bg-stone-900 text-white text-[11px] font-black">
                                  {u.unit}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-md bg-orange-100 text-orange-800 text-[11px] font-bold">
                                  Unit Weightage: ~{u.weightage}% ({u.topics.length} Topics)
                                </span>
                              </div>
                              <div className="text-base font-black text-stone-900">{u.title}</div>
                            </div>
                            <span className="text-xs font-bold text-stone-600 px-2.5 py-1 rounded-lg bg-white border border-stone-200">
                              {isUnitOpen ? '▲' : '▼'}
                            </span>
                          </button>

                          {isUnitOpen && (
                            <div className="p-4 pt-1 space-y-3 border-t border-amber-100 max-h-[62vh] overflow-y-auto overscroll-contain">
                              {filteredTopics.map((topic) => {
                                const topicKey = `${u.unit}::${topic.name}`;
                                const isTopicOpen = expandedTopics[topicKey] !== false;
                                const matchingQuestions = allQuestionsForSubject.filter(
                                  (q) =>
                                    q.unit === u.unit &&
                                    (q.topic.toLowerCase() === topic.name.toLowerCase() ||
                                      q.topic.toLowerCase().includes(topic.name.toLowerCase().slice(0, 14)))
                                );

                                return (
                                  <div
                                    key={topic.name}
                                    className="rounded-2xl bg-white border border-amber-200 p-4 space-y-3 shadow-2xs"
                                  >
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                      <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                          <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 text-[11px] font-bold">
                                            {topic.priority} Priority
                                          </span>
                                          <span className="text-xs font-bold text-orange-700">
                                            Weightage: {topic.weightage}%
                                          </span>
                                        </div>
                                        <h3 className="text-sm sm:text-base font-black text-stone-900">
                                          {toProfessionalTopicTitle(topic.name)}
                                        </h3>
                                      </div>
                                      <div className="text-right text-xs">
                                        <div className="font-bold text-stone-700">
                                          Asked {topic.askedCount}× in PYQs
                                        </div>
                                        <div className="text-[11px] text-stone-500">
                                          Jan/Dec: {topic.janDecCount} • May/June: {topic.mayJuneCount}
                                        </div>
                                      </div>
                                    </div>

                                    <div className="w-full h-1.5 rounded-full bg-amber-100 overflow-hidden">
                                      <div
                                        className="h-full bg-orange-500 rounded-full"
                                        style={{ width: `${Math.min(100, topic.weightage * 4)}%` }}
                                      />
                                    </div>

                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-stone-500 font-medium">
                                        Section: {topic.section}
                                      </span>
                                      <button
                                        onClick={() =>
                                          setExpandedTopics((prev) => ({
                                            ...prev,
                                            [topicKey]: !isTopicOpen,
                                          }))
                                        }
                                        className="font-bold text-orange-700 hover:underline cursor-pointer"
                                      >
                                        {isTopicOpen
                                          ? 'Hide Past Questions ▲'
                                          : `View Past RGPV Questions (${matchingQuestions.length || 1}) ▼`}
                                      </button>
                                    </div>

                                    {isTopicOpen && (
                                      <div className="space-y-2 pt-1">
                                        {(matchingQuestions.length > 0
                                          ? matchingQuestions
                                          : [
                                              {
                                                id: `${topicKey}-default`,
                                                unit: u.unit,
                                                qNo: 'Q.1 (a)',
                                                marks: 7,
                                                section: topic.section,
                                                session: `RGPV Dec-2025 (${currentSubject.code})`,
                                                topic: topic.name,
                                                text: `Explain ${toProfessionalTopicTitle(
                                                  topic.name
                                                )} with neat diagram and derive the required expression.`,
                                              },
                                            ]
                                        ).map((qItem) => (
                                          <div
                                            key={qItem.id}
                                            className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                          >
                                            <div className="space-y-1">
                                              <div className="text-[11px] font-bold text-orange-800">
                                                {qItem.session} • {qItem.section}
                                              </div>
                                              <div className="text-xs sm:text-sm font-medium text-stone-900">
                                                <span className="font-bold">{qItem.qNo}</span> [{qItem.marks}M]{' '}
                                                <MathRichText text={qItem.text} inline />
                                              </div>
                                            </div>
                                            <button
                                              onClick={() =>
                                                openQuestionPractice(qItem, u.unit, topic.name)
                                              }
                                              className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold whitespace-nowrap shadow-xs cursor-pointer"
                                            >
                                              Practice & AI Solution
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'pyqs' && (
                <div className="mt-4 space-y-4">
                  {currentSubject.papers.map((paper) => (
                    <div
                      key={paper.session}
                      className="bg-white rounded-3xl border border-amber-200 p-5 shadow-xs space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-black text-stone-900">{paper.session}</h3>
                        <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold">
                          {paper.questions.length} Solved PYQs
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {paper.questions.map((q) => (
                          <div
                            key={q.id}
                            className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-[11px] font-bold text-orange-800">
                                {q.unit} • {toProfessionalTopicTitle(q.topic)}
                              </div>
                              <div className="text-sm font-medium text-stone-900 mt-0.5">
                                <strong>{q.qNo}</strong> [{q.marks}M] <MathRichText text={q.text} inline />
                              </div>
                            </div>
                            <button
                              onClick={() =>
                                openQuestionPractice({ ...q, session: paper.session }, q.unit, q.topic)
                              }
                              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                            >
                              Solve & View Answer
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'planner' && renderStudyPlanView()}
              {activeTab === 'test' && renderGeminiTestView()}
              {activeTab === 'profile' && renderProfileView()}
            </div>

            {renderBottomNav(true)}

            {activeQuestionModal && (
              <div
                ref={modalScrollRef}
                onWheel={(e) => e.stopPropagation()}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs overflow-y-auto overscroll-contain flex items-start justify-center p-3 sm:p-5"
              >
                <div className="w-full max-w-3xl bg-white rounded-3xl border border-amber-200 shadow-2xl p-4 sm:p-6 my-2 space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
                    <div>
                      <div className="text-xs font-extrabold text-orange-700">
                        {activeQuestionModal.subjectCode} • {activeQuestionModal.session} •{' '}
                        {activeQuestionModal.marks} Marks
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-stone-900 mt-0.5">
                        {toProfessionalTopicTitle(activeQuestionModal.topicName)}
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveQuestionModal(null)}
                      className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 cursor-pointer"
                    >
                      Close ✕
                    </button>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-sm font-semibold text-stone-900">
                    <span className="font-black text-orange-800 mr-1.5">
                      {activeQuestionModal.qNo} [{activeQuestionModal.marks}M]
                    </span>
                    <MathRichText text={activeQuestionModal.question} inline />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
                      Write Your Answer (Optional — or click Full Model Answer)
                    </label>
                    <textarea
                      rows={3}
                      value={userAnswerDraft}
                      onChange={(e) => setUserAnswerDraft(e.target.value)}
                      placeholder="Type your derivation, points, or numerical steps here..."
                      className="w-full p-3 rounded-2xl border border-stone-300 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleRunGeminiAnswer('evaluate')}
                      disabled={isGeneratingAi}
                      className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingAi ? 'Generating Gemini AI...' : '✨ Evaluate with Gemini AI'}
                    </button>
                    <button
                      onClick={() => handleRunGeminiAnswer('generate')}
                      disabled={isGeneratingAi}
                      className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingAi ? 'Generating Gemini Answer...' : '★ Gemini AI Full Answer'}
                    </button>
                    <button
                      onClick={() => setShowLecturePlayer((prev) => !prev)}
                      className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                    >
                      {showLecturePlayer ? 'Hide Video Lecture' : '▶ Watch YouTube Lecture'}
                    </button>
                  </div>

                  {showLecturePlayer && activeLecture && (
                    <div className="rounded-2xl bg-stone-900 text-white p-3.5 space-y-2.5 animate-fade-up">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold text-amber-300">
                          ▶ {activeLecture.title}
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={`https://www.youtube.com/watch?v=${activeLecture.videoId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-[11px] font-bold text-white"
                          >
                            Watch on YouTube ↗
                          </a>
                          <a
                            href={activeLecture.playlistUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-stone-700 hover:bg-stone-600 text-[11px] font-bold text-amber-200"
                          >
                            Full Playlist ↗
                          </a>
                        </div>
                      </div>
                      <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube-nocookie.com/embed/${activeLecture.videoId}?rel=0`}
                          title={activeLecture.title}
                          referrerPolicy="strict-origin-when-cross-origin"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}

                  {isGeneratingAi && (
                    <div className="p-6 rounded-2xl bg-white border border-sky-200/90 shadow-sm flex flex-col items-center justify-center text-center space-y-3 animate-fade-up">
                      <div className="relative w-24 h-24 rounded-3xl bg-white flex items-center justify-center">
                        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-teal-300/35 via-sky-300/35 to-blue-400/35 blur-xl animate-galaxy-flash pointer-events-none" />
                        <svg viewBox="0 0 100 100" className="relative w-20 h-20 overflow-visible">
                          <defs>
                            <linearGradient id="galaxyMainGrad" x1="15%" y1="10%" x2="85%" y2="90%">
                              <stop offset="0%" stopColor="#14B8A6" />
                              <stop offset="50%" stopColor="#0EA5E9" />
                              <stop offset="100%" stopColor="#3B82F6" />
                            </linearGradient>
                            <linearGradient id="galaxyClusterGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#38BDF8" />
                              <stop offset="100%" stopColor="#2563EB" />
                            </linearGradient>
                            <linearGradient id="galaxyClusterGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#60A5FA" />
                              <stop offset="100%" stopColor="#4F46E5" />
                            </linearGradient>
                          </defs>
                          <path
                            className="animate-galaxy-tiny"
                            fill="#93C5FD"
                            d="M 18 16 Q 18 24 26 24 Q 18 24 18 32 Q 18 24 10 24 Q 18 24 18 16 Z"
                          />
                          <path
                            className="animate-galaxy-main"
                            fill="url(#galaxyMainGrad)"
                            d="M 46 14 Q 46 38 70 38 Q 46 38 46 62 Q 46 38 22 38 Q 46 38 46 14 Z"
                          />
                          <path
                            className="animate-galaxy-cluster-a"
                            fill="url(#galaxyClusterGrad1)"
                            d="M 60 56 Q 60 71 75 71 Q 60 71 60 86 Q 60 71 45 71 Q 60 71 60 56 Z"
                          />
                          <path
                            className="animate-galaxy-cluster-b"
                            fill="url(#galaxyClusterGrad2)"
                            d="M 80 46 Q 80 58 92 58 Q 80 58 80 70 Q 80 58 68 58 Q 80 58 80 46 Z"
                          />
                        </svg>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-black bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 bg-clip-text text-transparent">
                          Gemini AI is evaluating & writing your answer...
                        </div>
                        <div className="text-xs text-stone-500">
                          Structuring definition, labeled diagram, equations & RGPV exam steps
                        </div>
                      </div>
                    </div>
                  )}

                  {aiEvaluation && !isGeneratingAi && (
                    <div className="space-y-4 pt-2 animate-fade-up">
                      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                        <div className="text-xs sm:text-sm font-black text-emerald-950">
                          ✓ {aiEvaluation.verdict}
                        </div>
                        <span className="px-3 py-1 rounded-xl bg-emerald-700 text-white text-xs font-black">
                          {aiEvaluation.scoreLabel}
                        </span>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-amber-200 space-y-2">
                        <div className="text-[11px] font-black uppercase tracking-wider text-orange-700">
                          Definition & Introduction
                        </div>
                        <MathRichText text={aiEvaluation.definitionSection} />
                      </div>

                      <RGPVExamDiagramCard
                        topicName={activeQuestionModal.topicName}
                        questionText={activeQuestionModal.question}
                      />

                      {aiEvaluation.formulaBox && (
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
                          <div className="text-[11px] font-black uppercase tracking-wider text-orange-800">
                            Governing Formula
                          </div>
                          <MathRichText text={`$$${aiEvaluation.formulaBox}$$`} />
                        </div>
                      )}

                      <div className="space-y-3">
                        {(aiEvaluation.detailedSections || []).map((sec, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2"
                          >
                            <h4 className="text-sm font-black text-stone-900">{sec.heading}</h4>
                            <MathRichText text={sec.content} />
                          </div>
                        ))}
                      </div>

                      {aiEvaluation.conclusion && (
                        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                          <div className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
                            Conclusion
                          </div>
                          <MathRichText text={aiEvaluation.conclusion} />
                        </div>
                      )}

                      <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-black text-stone-900">
                            Ask Doubt / Follow-Up Chat
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              onClick={() =>
                                handleAskFollowUp('Give a short-form 5-bullet revision summary of this answer.')
                              }
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-stone-300 text-[11px] font-bold text-stone-700 cursor-pointer"
                            >
                              + Short-form summary
                            </button>
                            <button
                              onClick={() =>
                                handleAskFollowUp('Give key RGPV exam scoring tips and common mistakes to avoid.')
                              }
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-stone-300 text-[11px] font-bold text-stone-700 cursor-pointer"
                            >
                              + RGPV exam tips
                            </button>
                          </div>
                        </div>

                        {doubtMessages.length > 0 && (
                          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                            {doubtMessages.map((msg, mIdx) => (
                              <div
                                key={mIdx}
                                className={`p-3 rounded-xl text-xs ${
                                  msg.role === 'user'
                                    ? 'bg-stone-900 text-white ml-8 font-medium'
                                    : 'bg-white border border-amber-200 text-stone-800 mr-4'
                                }`}
                              >
                                {msg.role === 'user' ? msg.text : <MathRichText text={msg.text} />}
                              </div>
                            ))}
                          </div>
                        )}

                        {isAskingDoubt && (
                          <div className="text-xs font-bold text-orange-700 animate-pulse">
                            Gemini AI is typing your reply...
                          </div>
                        )}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleAskFollowUp();
                          }}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            value={doubtInput}
                            onChange={(e) => setDoubtInput(e.target.value)}
                            placeholder="Ask your doubt or request a short-form summary..."
                            className="flex-1 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs focus:outline-none focus:border-orange-500"
                          />
                          <button
                            type="submit"
                            disabled={isAskingDoubt || !doubtInput.trim()}
                            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black cursor-pointer disabled:opacity-50"
                          >
                            Send ↑
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
