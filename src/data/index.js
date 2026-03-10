// ─── SUBJECTS & FORMULAS ─────────────────────────────────────
export const SUBJECTS = {
  mechanical: {
    name: 'Mechanical Engineering', icon: '⚙️', color: '#f59e0b',
    meta: '8 Topics · 980 Formulas · 720 Concepts',
    chips: ['Thermodynamics', 'Fluid Mechanics', 'SOM', '+5'],
    progress: 3,
    topics: [
      { name: 'Thermodynamics', count: 120, formulas: [
        { id:'t1', name:'First Law',           formula:'Q = ΔU + W',           desc:'Energy conservation — heat added equals change in internal energy plus work done.', tag:'Core' },
        { id:'t2', name:'Carnot Efficiency',   formula:'η = 1 − T_L / T_H',   desc:'Maximum theoretical efficiency between two temperature reservoirs.',              tag:'Efficiency' },
        { id:'t3', name:'Ideal Gas Law',       formula:'PV = nRT',             desc:'Relates pressure, volume, moles, temperature. R = 8.314 J/mol·K.',               tag:'Gases' },
        { id:'t4', name:'Enthalpy',            formula:'H = U + PV',           desc:'Useful in constant-pressure processes. ΔH = Q_p.',                               tag:'State' },
        { id:'t5', name:'Clausius (2nd Law)',  formula:'dS ≥ δQ / T',         desc:'Entropy never decreases. Real processes are irreversible.',                       tag:'Entropy' },
      ]},
      { name: 'Fluid Mechanics', count: 90, formulas: [
        { id:'f1', name:'Continuity Eqn',      formula:'A₁V₁ = A₂V₂',         desc:'Mass conservation for incompressible steady flow.',                              tag:'Flow' },
        { id:'f2', name:"Bernoulli's Eqn",     formula:'P + ½ρv² + ρgh = C',  desc:'Energy conservation along streamline for ideal flow.',                           tag:'Core' },
        { id:'f3', name:'Reynolds Number',     formula:'Re = ρVD / μ',         desc:'Re < 2300: laminar · Re > 4000: turbulent.',                                     tag:'Dimensionless' },
        { id:'f4', name:'Darcy-Weisbach',      formula:'h_f = f(L/D)(V²/2g)', desc:'Head loss due to friction. f = Darcy friction factor.',                          tag:'Losses' },
      ]},
      { name: 'Strength of Materials', count: 110, formulas: [
        { id:'s1', name:"Hooke's Law",         formula:'σ = Eε',               desc:'Linear elastic relation. E = Young\'s Modulus.',                                 tag:'Elastic' },
        { id:'s2', name:'Bending Equation',    formula:'M/I = σ/y = E/R',      desc:'Relates bending moment, area moment, stress, and curvature.',                   tag:'Beams' },
        { id:'s3', name:'Torsion Equation',    formula:'T/J = τ/r = Gθ/L',    desc:'For circular shafts under torque. J = polar moment of inertia.',                 tag:'Torsion' },
      ]},
    ]
  },
  cs: {
    name: 'Computer Science', icon: '💻', color: '#3b82f6',
    meta: '9 Topics · 760 Formulas · 640 Concepts',
    chips: ['Algorithms', 'OS', 'DBMS', '+6'],
    progress: 29,
    topics: [
      { name: 'Algorithms', count: 95, formulas: [
        { id:'a1', name:'Quicksort Avg',       formula:'T(n) = O(n log n)',            desc:'Worst case O(n²) when pivot is always extreme.',                          tag:'Sorting' },
        { id:'a2', name:'Master Theorem',      formula:'T(n) = aT(n/b) + f(n)',        desc:'Case 2: T(n) = Θ(n^log_b(a) · log n) when f = Θ(n^log_b a).',          tag:'Recurrence' },
        { id:'a3', name:'Dijkstra',            formula:'O((V + E) log V)',              desc:'Using min-heap. V = vertices, E = edges. Fails on negative weights.',     tag:'Graphs' },
        { id:'a4', name:'Binary Search',       formula:'T(n) = O(log n)',              desc:'Each step halves search space. Requires sorted array.',                   tag:'Search' },
        { id:'a5', name:'Heap Build',          formula:'O(n)',                          desc:'Bottom-up heapification is O(n), not O(n log n).',                       tag:'Heaps' },
      ]},
      { name: 'Operating Systems', count: 80, formulas: [
        { id:'o1', name:"Banker's Algorithm",  formula:'Need[i] = Max[i] − Alloc[i]', desc:'Deadlock avoidance: safe if safe sequence exists.',                       tag:'Deadlock' },
        { id:'o2', name:'Effective Access Time',formula:'EAT = α·Cache + (1−α)·Mem',  desc:'α is the hit ratio. Evaluates cache performance.',                        tag:'Memory' },
        { id:'o3', name:"Little's Law",        formula:'L = λ × W',                   desc:'Avg number in system = arrival rate × avg wait time.',                    tag:'Scheduling' },
      ]},
      { name: 'DBMS', count: 70, formulas: [
        { id:'d1', name:'BCNF',                formula:'∀ FD X→Y: X is superkey',     desc:'No non-trivial FD where LHS is not a superkey.',                          tag:'Normalization' },
        { id:'d2', name:'Conflict Serializability',formula:'Precendence graph: acyclic',desc:'Schedule is conflict serializable iff no cycle in precedence graph.',    tag:'Transactions' },
      ]},
      { name: 'Computer Networks', count: 65, formulas: [
        { id:'n1', name:'Propagation Delay',   formula:'T_prop = Distance / Speed',   desc:'Speed ≈ 2×10⁸ m/s in copper.',                                            tag:'Delay' },
        { id:'n2', name:'Stop-and-Wait η',     formula:'η = 1/(1+2a), a=T_prop/T_tx', desc:'Efficiency drops for large propagation delays.',                          tag:'ARQ' },
      ]},
    ]
  }
}

// ─── PYQ DATA ─────────────────────────────────────────────────
export const PYQ_DATA = [
  { id:1, year:'GATE 2024', subject:'cs', difficulty:'MEDIUM', tags:['Algorithms','Heap'],
    question:'What is the time complexity of building a heap from n elements?',
    answer:'O(n) — using bottom-up heapification (not O(n log n))' },
  { id:2, year:'GATE 2023', subject:'cs', difficulty:'EASY',   tags:['DBMS','Normalization'],
    question:'For relation R(A,B,C) with FDs A→B and B→C, what is the minimal key?',
    answer:'A — it determines all other attributes transitively' },
  { id:3, year:'GATE 2023', subject:'me', difficulty:'EASY',   tags:['Thermodynamics','Carnot'],
    question:'Carnot efficiency of a heat engine between 300 K and 500 K?',
    answer:'η = 1 − 300/500 = 40%' },
  { id:4, year:'GATE 2022', subject:'me', difficulty:'EASY',   tags:['Fluid Mechanics','Reynolds'],
    question:'In a pipe flow with Re = 1800, the flow regime is:',
    answer:'Laminar — since Re < 2300' },
  { id:5, year:'GATE 2024', subject:'cs', difficulty:'MEDIUM', tags:['OS','Scheduling'],
    question:'Which CPU scheduling algorithm can cause starvation?',
    answer:'Priority Scheduling (without aging) — low-priority processes may never execute' },
  { id:6, year:'GATE 2022', subject:'cs', difficulty:'EASY',   tags:['Algorithms','Sorting'],
    question:'Worst-case time complexity of Quicksort?',
    answer:'O(n²) — occurs when pivot is always the smallest or largest element' },
  { id:7, year:'GATE 2023', subject:'cs', difficulty:'HARD',   tags:['Algorithms','Graphs'],
    question:"What is the result of running Dijkstra's algorithm on a graph with negative weight edges?",
    answer:'Incorrect result — Dijkstra does not handle negative weights; use Bellman-Ford instead' },
  { id:8, year:'GATE 2022', subject:'me', difficulty:'MEDIUM', tags:['Thermodynamics','Entropy'],
    question:'Entropy change for a reversible adiabatic process is:',
    answer:'Zero — dS = δQ/T = 0 since δQ = 0 for adiabatic process' },
]

// ─── BLOG POSTS ───────────────────────────────────────────────
export const BLOG_POSTS = [
  {
    id: 1, featured: true,
    title: 'Engineering Mathematics for GATE: The Complete Formula Cheatsheet',
    excerpt: 'Linear Algebra, Calculus, Probability, and Differential Equations — every formula you need for GATE Maths in one place with clear explanations.',
    category: 'maths', categoryLabel: 'Engineering Maths', emoji: '📐',
    author: 'Tushar Kant', authorColor: '#8b5cf6', authorInitials: 'TK', role: 'Admin',
    date: 'Feb 28, 2026', readTime: '8 min read',
    tags: ['Maths', 'Linear Algebra', 'Calculus', 'Probability'],
    content: `
<p>Engineering Mathematics carries <strong>13–15 marks</strong> in GATE CS and ~10 marks in GATE ME. These are the easiest marks to score if you know formulas cold.</p>
<h2>Linear Algebra</h2>
<ul>
  <li>Rank-Nullity: <code>rank(A) + nullity(A) = n</code></li>
  <li>Invertible iff: <code>det(A) ≠ 0</code></li>
  <li>Eigenvalues: <code>det(A − λI) = 0</code></li>
</ul>
<div class="blog-formula">det(A) = Σ (−1)^(i+j) · a_ij · M_ij</div>
<h2>Calculus</h2>
<ul>
  <li>L'Hôpital: 0/0 or ∞/∞ → differentiate num & denom</li>
  <li>Integration by parts: <code>∫u dv = uv − ∫v du</code></li>
</ul>
<h2>Probability & Statistics</h2>
<ul>
  <li>Bayes: <code>P(A|B) = P(B|A)·P(A) / P(B)</code></li>
  <li>Variance: <code>Var(X) = E[X²] − (E[X])²</code></li>
  <li>Binomial: <code>P(X=k) = C(n,k)·p^k·(1−p)^(n−k)</code></li>
</ul>
<div class="blog-tip"><span>💡</span><span>GATE loves questions on eigenvalues, rank, and system of equations — these appear almost every year.</span></div>
<p>Master these and Engineering Maths becomes a guaranteed 12+ marks section.</p>`
  },
  {
    id: 2, featured: false,
    title: 'Dynamic Programming: From Recursion to Optimisation',
    excerpt: 'DP is the most feared topic in GATE CS. This post breaks it down — memoization, tabulation, and the top DP problems every aspirant must solve.',
    category: 'concepts', categoryLabel: 'Concepts', emoji: '🔄',
    author: 'Tushar Kant', authorColor: '#10b981', authorInitials: 'TK', role: 'Admin',
    date: 'Feb 20, 2026', readTime: '10 min read',
    tags: ['Algorithms', 'Dynamic Programming', 'CS'],
    content: `
<p>Dynamic Programming appears in <strong>2–3 questions every GATE</strong> — often worth 4–6 marks.</p>
<h2>The Core Idea</h2>
<p>DP solves problems with <strong>overlapping subproblems</strong> by storing results to avoid recomputation. Two conditions: optimal substructure + overlapping subproblems.</p>
<h2>Memoization vs Tabulation</h2>
<pre>// Memoization (top-down)
memo = {}
def fib(n):
    if n in memo: return memo[n]
    memo[n] = fib(n-1) + fib(n-2)
    return memo[n]</pre>
<h2>Top 10 GATE DP Problems</h2>
<ol>
  <li>0/1 Knapsack — O(nW)</li>
  <li>Longest Common Subsequence — O(mn)</li>
  <li>Matrix Chain Multiplication — O(n³)</li>
  <li>Edit Distance — O(mn)</li>
  <li>Coin Change — O(n·amount)</li>
  <li>Floyd-Warshall — O(n³)</li>
  <li>Optimal BST — O(n³)</li>
  <li>Rod Cutting — O(n²)</li>
  <li>Longest Increasing Subsequence — O(n log n)</li>
  <li>Partition Problem — O(n·sum)</li>
</ol>
<blockquote>GATE rarely asks implementation. It asks you to identify the recurrence or time complexity.</blockquote>`
  },
  {
    id: 3, featured: false,
    title: 'GATE 2025 Last 30 Days Plan — Week-by-Week',
    excerpt: 'With one month left, every day counts. An exact subject-wise plan for the final 30 days that top scorers follow.',
    category: 'strategy', categoryLabel: 'Strategy', emoji: '📅',
    author: 'Tushar Kant', authorColor: '#f59e0b', authorInitials: 'TK', role: 'Admin',
    date: 'Feb 10, 2026', readTime: '6 min read',
    tags: ['Strategy', 'Planning', 'Last Month'],
    content: `
<p>The last 30 days can make or break your rank. This is not the time for new topics — it's time for consolidation and speed.</p>
<h2>Week 1 — Patch Weak Areas</h2>
<ul>
  <li>Day 1: Full mock + analysis</li>
  <li>Day 2–5: Focused revision of 2–3 weakest topics</li>
  <li>Day 6: Topic-wise PYQs for weak areas</li>
  <li>Day 7: Rest + light formula review</li>
</ul>
<h2>Week 2 — Subject Consolidation</h2>
<p>One subject per day, formula sheets only. No textbooks.</p>
<div class="blog-tip"><span>📌</span><span>Use QuickRevise formula cards — breeze through each subject in 1–2 hours instead of re-reading textbooks.</span></div>
<h2>Week 3 — Speed & Accuracy</h2>
<p>Daily mocks with strict 3-hour timing. Attempt all 1-mark questions first. Skip and come back to hard 2-markers.</p>
<h2>Week 4 — Revision Only</h2>
<ul>
  <li>Day 1–4: All formula sheets</li>
  <li>Day 5: Previous year full paper</li>
  <li>Day 6: Very light revision only</li>
  <li>Day 7 (Eve): Sleep by 10pm. Set 2 alarms.</li>
</ul>
<blockquote>The exam is won in months of preparation, not in the last 7 days. Use that week to stay sharp.</blockquote>`
  },
  {
    id: 4, featured: false,
    title: 'Best Free Resources for GATE 2025 — Handpicked & Tested',
    excerpt: 'Free YouTube channels, PDFs, and tools that top rankers actually used. No paid course needed.',
    category: 'resources', categoryLabel: 'Resources', emoji: '📚',
    author: 'Tushar Kant', authorColor: '#ef4444', authorInitials: 'TK', role: 'Admin',
    date: 'Jan 30, 2026', readTime: '5 min read',
    tags: ['Resources', 'Free', 'YouTube'],
    content: `
<p>You do not need to spend ₹20,000 on a coaching institute to crack GATE.</p>
<h2>YouTube Channels</h2>
<ul>
  <li><strong>NPTEL</strong> — IIT professors, gold standard</li>
  <li><strong>Gate Smashers</strong> — DS, Algorithms, DBMS explained brilliantly</li>
  <li><strong>Abdul Bari</strong> — Best Algorithms playlist on the internet</li>
  <li><strong>Neso Academy</strong> — OS, CN, Digital Logic</li>
  <li><strong>Jenny's Lectures</strong> — TOC, Compiler Design</li>
</ul>
<h2>Free Websites</h2>
<ul>
  <li><strong>GATE Overflow</strong> — Community Q&amp;A with detailed explanations</li>
  <li><strong>GeeksforGeeks</strong> — Topic-wise GATE CS notes</li>
  <li><strong>QuickRevise</strong> — Formula cards + PYQ bank (that's us 😊)</li>
</ul>
<div class="blog-tip"><span>💰</span><span>Spend money on test series (MADE Easy / GATE Academy), not video courses. All videos you need are free on YouTube.</span></div>`
  },
  {
    id: 5, featured: false,
    title: 'Thermodynamics for GATE ME — Every Formula with Intuition',
    excerpt: 'First Law, Second Law, Carnot Cycle — all thermodynamics formulas for GATE Mechanical with the intuition behind each one.',
    category: 'concepts', categoryLabel: 'Concepts', emoji: '🔥',
    author: 'Tushar Kant', authorColor: '#06b6d4', authorInitials: 'TK', role: 'Admin',
    date: 'Jan 18, 2026', readTime: '9 min read',
    tags: ['Mechanical', 'Thermodynamics', 'Formulas'],
    content: `
<p>Thermodynamics is the highest-weightage topic in GATE ME — often 8–12 marks.</p>
<div class="blog-formula">Q = ΔU + W</div>
<p><strong>Intuition:</strong> Energy you put in either raises internal energy or does work. Energy is never lost.</p>
<div class="blog-formula">η_Carnot = 1 − T_L / T_H</div>
<p>GATE loves: "T_L = 300K, T_H = 600K, find max efficiency." Answer: <strong>50%</strong>.</p>
<h2>Ideal Gas Relations</h2>
<ul>
  <li><code>PV = mRT</code></li>
  <li><code>Cp − Cv = R</code></li>
  <li><code>γ = Cp/Cv = 1.4</code> for air</li>
  <li>Isentropic: <code>PV^γ = constant</code></li>
</ul>
<div class="blog-tip"><span>🎯</span><span>GATE Thermo questions often combine two laws. Always draw the T-s or P-v diagram first.</span></div>`
  },
]

// ─── QUIZ ────────────────────────────────────────────────────
export const QUIZ = [
  { id:1, q:'Average-case time complexity of Quicksort?',           opts:['O(n)','O(n log n)','O(log n)','O(n²)'],          ans:1, topic:'Algorithms' },
  { id:2, q:'Carnot efficiency between 300 K and 600 K?',          opts:['25%','40%','50%','60%'],                          ans:2, topic:'Thermodynamics' },
  { id:3, q:'Re < 2300 means the flow is:',                        opts:['Turbulent','Transitional','Laminar','Sonic'],     ans:2, topic:'Fluid Mechanics' },
  { id:4, q:'BCNF requires every FD X→Y where X is:',             opts:['Primary key','Candidate key','Superkey','Any key'],ans:2, topic:'DBMS' },
  { id:5, q:'Time complexity of building a heap from n elements?',  opts:['O(n log n)','O(n)','O(log n)','O(n²)'],          ans:1, topic:'Algorithms' },
  { id:6, q:"Dijkstra's algorithm fails on graphs with:",           opts:['Cycles','Negative weights','Dense edges','Self loops'],ans:1, topic:'Algorithms' },
  { id:7, q:'First Law of Thermodynamics states:',                 opts:['Entropy increases','Energy is conserved','PV=nRT','Work = Heat'],ans:1, topic:'Thermodynamics' },
  { id:8, q:'Stop-and-Wait efficiency η = 1/(1+2a). a equals:',   opts:['T_prop/T_trans','T_trans/T_prop','T_prop × BW','1/T_prop'],ans:0, topic:'Networks' },
]
