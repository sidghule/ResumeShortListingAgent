// import { useState } from "react";

// const ROLES = [
//   "react developer",
//   "python developer",
//   "backend engineer",
//   "backend developer",
//   "fullstack developer",
//   "java developer",
// ];

// const API_BASE = "http://127.0.0.1:8000";

// const getInitials = (name = "") =>
//   name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

// const getScoreBadge = (score) => {
//   if (score >= 80) return { bg: "bg-emerald-100", text: "text-emerald-700", label: "Excellent", ring: "ring-emerald-200" };
//   if (score >= 60) return { bg: "bg-blue-100", text: "text-blue-700", label: "Good", ring: "ring-blue-200" };
//   if (score >= 40) return { bg: "bg-amber-100", text: "text-amber-700", label: "Fair", ring: "ring-amber-200" };
//   return { bg: "bg-red-100", text: "text-red-700", label: "Low", ring: "ring-red-200" };
// };

// const avatarColors = [
//   "bg-emerald-100 text-emerald-700",
//   "bg-blue-100 text-blue-700",
//   "bg-violet-100 text-violet-700",
//   "bg-amber-100 text-amber-700",
//   "bg-pink-100 text-pink-700",
// ];

// const rankEmoji = ["🥇", "🥈", "🥉"];

// export default function App() {
//   const [role, setRole] = useState("");
//   const [topN, setTopN] = useState(5);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [searched, setSearched] = useState(false);
//   const [jdText, setJdText] = useState("");
//   const [extractedReqs, setExtractedReqs] = useState(null);
//   const [matchMode, setMatchMode] = useState("role");
//   const [expandedCard, setExpandedCard] = useState(null);

//   const reset = () => {
//     setCandidates([]);
//     setSearched(false);
//     setError("");
//     setExtractedReqs(null);
//     setExpandedCard(null);
//   };

//   const handleSearch = async () => {
//     if (!role) return;
//     setLoading(true);
//     reset();
//     setSearched(true);
//     try {
//       const res = await fetch(`${API_BASE}/smart-match`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ role, top_n: topN }),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.detail || "Something went wrong");
//       setCandidates(data.candidates || []);
//     } catch (err) {
//       setError(err.message || "Failed to connect. Make sure uvicorn is running!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleJDSearch = async () => {
//     if (!jdText.trim()) return;
//     setLoading(true);
//     reset();
//     setSearched(true);
//     try {
//       const res = await fetch(`${API_BASE}/match-by-jd`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ jd_text: jdText, top_n: topN }),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.detail || "Something went wrong");
//       setCandidates(data.candidates || []);
//       setExtractedReqs(data.extracted_requirements || null);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleContact = (email, name) => {
//     const subject = encodeURIComponent(
//       `Job Opportunity - ${matchMode === "jd" ? "Open Position" : role.replace(/\b\w/g, (c) => c.toUpperCase())}`
//     );
//     const body = encodeURIComponent(
//       `Hi ${name},\n\nWe came across your profile and would love to connect regarding an exciting opportunity.\n\nBest regards`
//     );
//     window.open(`mailto:${email}?subject=${subject}&body=${body}`);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">

//       {/* Top navbar */}
//       <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow">
//             <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
//               <circle cx="9" cy="7" r="4" />
//               <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
//             </svg>
//           </div>
//           <div>
//             <h1 className="text-base font-semibold text-gray-800">AI Resume Matcher</h1>
//             <p className="text-xs text-gray-400">Powered by Groq + FAISS</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
//           <span className="text-xs text-gray-500">API connected</span>
//         </div>
//       </nav>

//       <div className="max-w-3xl mx-auto px-4 py-8">

//         {/* Hero */}
//         <div className="text-center mb-8">
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Find the perfect candidate</h2>
//           <p className="text-gray-500 text-sm">Search by role or paste a job description — AI does the rest</p>
//         </div>

//         {/* Search Card */}
//         <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">

//           {/* Mode Toggle */}
//           <div className="flex gap-2 mb-5 bg-gray-100 p-1 rounded-xl w-fit">
//             <button
//               onClick={() => { setMatchMode("role"); reset(); }}
//               className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${matchMode === "role" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
//             >
//               🎯 Role based
//             </button>
//             <button
//               onClick={() => { setMatchMode("jd"); reset(); }}
//               className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${matchMode === "jd" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
//             >
//               📄 Job description
//             </button>
//           </div>

//           {/* Role based */}
//           {matchMode === "role" && (
//             <div className="flex gap-3 items-end">
//               <div className="flex-1">
//                 <label className="block text-xs font-medium text-gray-500 mb-1.5">Select role</label>
//                 <select
//                   value={role}
//                   onChange={(e) => setRole(e.target.value)}
//                   className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition"
//                 >
//                   <option value="">Choose a role...</option>
//                   {ROLES.map((r) => (
//                     <option key={r} value={r}>{r.replace(/\b\w/g, (c) => c.toUpperCase())}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-500 mb-1.5">Top N</label>
//                 <select
//                   value={topN}
//                   onChange={(e) => setTopN(Number(e.target.value))}
//                   className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
//                 >
//                   {[3, 5, 10].map((n) => <option key={n} value={n}>{n}</option>)}
//                 </select>
//               </div>
//               <button
//                 onClick={handleSearch}
//                 disabled={!role || loading}
//                 className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${role && !loading ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm hover:shadow" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
//               >
//                 {loading ? (
//                   <span className="flex items-center gap-2">
//                     <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
//                     </svg>
//                     Searching...
//                   </span>
//                 ) : "Search →"}
//               </button>
//             </div>
//           )}

//           {/* JD based */}
//           {matchMode === "jd" && (
//             <div className="flex flex-col gap-3">
//               <div>
//                 <label className="block text-xs font-medium text-gray-500 mb-1.5">Paste job description</label>
//                 <textarea
//                   value={jdText}
//                   onChange={(e) => setJdText(e.target.value)}
//                   placeholder="e.g. We are looking for a React developer with 4+ years experience, strong TypeScript and Next.js skills, experience with large scale applications..."
//                   rows={5}
//                   className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition resize-none"
//                 />
//               </div>
//               <div className="flex gap-3 items-center justify-end">
//                 <select
//                   value={topN}
//                   onChange={(e) => setTopN(Number(e.target.value))}
//                   className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
//                 >
//                   {[3, 5, 10].map((n) => <option key={n} value={n}>{n}</option>)}
//                 </select>
//                 <button
//                   onClick={handleJDSearch}
//                   disabled={!jdText.trim() || loading}
//                   className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${jdText.trim() && !loading ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm hover:shadow" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
//                 >
//                   {loading ? (
//                     <span className="flex items-center gap-2">
//                       <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
//                       </svg>
//                       Analyzing...
//                     </span>
//                   ) : "Find candidates →"}
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Extracted Requirements */}
//         {extractedReqs && matchMode === "jd" && (
//           <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mb-5">
//             <p className="text-xs font-semibold text-emerald-700 mb-2">✨ AI extracted from your JD:</p>
//             <div className="flex flex-wrap gap-2">
//               {extractedReqs.required_skills?.map((s) => (
//                 <span key={s} className="bg-emerald-500 text-white text-xs px-3 py-1 rounded-full font-medium">{s}</span>
//               ))}
//               {extractedReqs.preferred_skills?.map((s) => (
//                 <span key={s} className="bg-emerald-200 text-emerald-800 text-xs px-3 py-1 rounded-full">{s}</span>
//               ))}
//               {extractedReqs.experience_years > 0 && (
//                 <span className="bg-emerald-700 text-white text-xs px-3 py-1 rounded-full font-medium">
//                   {extractedReqs.experience_years}+ years exp
//                 </span>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Error */}
//         {error && (
//           <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-5 flex items-start gap-3">
//             <span className="text-red-400 text-lg">⚠️</span>
//             <p className="text-sm text-red-600">{error}</p>
//           </div>
//         )}

//         {/* Loading skeleton */}
//         {loading && (
//           <div className="space-y-4">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
//                 <div className="flex gap-4">
//                   <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
//                   <div className="flex-1 space-y-2">
//                     <div className="h-4 bg-gray-200 rounded w-1/3"></div>
//                     <div className="h-3 bg-gray-100 rounded w-1/2"></div>
//                     <div className="flex gap-2 mt-3">
//                       <div className="h-6 bg-gray-100 rounded-full w-16"></div>
//                       <div className="h-6 bg-gray-100 rounded-full w-20"></div>
//                       <div className="h-6 bg-gray-100 rounded-full w-14"></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* No results */}
//         {!loading && searched && candidates.length === 0 && !error && (
//           <div className="text-center py-16">
//             <div className="text-5xl mb-4">🔍</div>
//             <p className="text-gray-500 text-sm">No candidates found.</p>
//             <p className="text-gray-400 text-xs mt-1">Try a different role or add more resumes to the database.</p>
//           </div>
//         )}

//         {/* Results */}
//         {!loading && candidates.length > 0 && (
//           <div>
//             <div className="flex items-center justify-between mb-4">
//               <p className="text-sm text-gray-500">
//                 <span className="font-semibold text-gray-700">{candidates.length} candidates</span> matched for{" "}
//                 <span className="text-emerald-600 font-medium">
//                   {matchMode === "jd" ? "your job description" : role.replace(/\b\w/g, (c) => c.toUpperCase())}
//                 </span>
//               </p>
//             </div>

//             <div className="space-y-4">
//               {candidates.map((c, i) => {
//                 const score = c.final_score ?? c.score ?? 0;
//                 const badge = getScoreBadge(score);
//                 const avatarColor = avatarColors[i % avatarColors.length];
//                 const isExpanded = expandedCard === i;

//                 return (
//                   <div
//                     key={c.file}
//                     className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200"
//                   >
//                     {/* Main row */}
//                     <div className="p-5">
//                       <div className="flex items-start gap-4">

//                         {/* Avatar */}
//                         <div className="relative flex-shrink-0">
//                           <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold ${avatarColor}`}>
//                             {getInitials(c.name)}
//                           </div>
//                           {i < 3 && (
//                             <span className="absolute -top-1 -right-1 text-sm">{rankEmoji[i]}</span>
//                           )}
//                         </div>

//                         {/* Info */}
//                         <div className="flex-1 min-w-0">
//                           <div className="flex items-start justify-between gap-3 flex-wrap">
//                             <div>
//                               <h3 className="text-sm font-semibold text-gray-800">{c.name}</h3>
//                               <p className="text-xs text-gray-500 mt-0.5">
//                                 {c.current_role || "Role not specified"} · {c.experience_years || 0} yrs exp
//                               </p>
//                             </div>
//                             <span className={`text-xs font-semibold px-3 py-1 rounded-full ring-1 ${badge.bg} ${badge.text} ${badge.ring}`}>
//                               {Math.round(score)} — {badge.label}
//                             </span>
//                           </div>

//                           {/* Score pills */}
//                           <div className="flex gap-4 mt-3">
//                             {c.rule_score !== undefined && (
//                               <div className="text-center">
//                                 <p className="text-xs text-gray-400">Rule</p>
//                                 <p className="text-sm font-semibold text-gray-700">{Math.round(c.rule_score)}</p>
//                               </div>
//                             )}
//                             {c.embedding_score !== undefined && (
//                               <div className="text-center">
//                                 <p className="text-xs text-gray-400">Semantic</p>
//                                 <p className="text-sm font-semibold text-gray-700">{Math.round(c.embedding_score)}</p>
//                               </div>
//                             )}
//                             {c.score !== undefined && c.rule_score === undefined && (
//                               <div className="text-center">
//                                 <p className="text-xs text-gray-400">Match</p>
//                                 <p className="text-sm font-semibold text-gray-700">{Math.round(c.score)}</p>
//                               </div>
//                             )}
//                           </div>

//                           {/* Matched skills */}
//                           {c.matched_skills && c.matched_skills.length > 0 && (
//                             <div className="flex flex-wrap gap-1.5 mt-3">
//                               {c.matched_skills.map((skill) => (
//                                 <span key={skill} className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-0.5 rounded-full font-medium border border-emerald-100">
//                                   ✓ {skill}
//                                 </span>
//                               ))}
//                             </div>
//                           )}
//                         </div>
//                       </div>

//                       {/* Actions row */}
//                       <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
//                         <button
//                           onClick={() => setExpandedCard(isExpanded ? null : i)}
//                           className="text-xs text-gray-400 hover:text-gray-600 transition flex items-center gap-1"
//                         >
//                           {isExpanded ? "▲ Hide details" : "▼ View details"}
//                         </button>
//                         <button
//                           onClick={() => handleContact(c.email, c.name)}
//                           disabled={!c.email}
//                           className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${c.email ? "bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-100" : "bg-gray-50 text-gray-300 cursor-not-allowed border border-gray-100"}`}
//                         >
//                           <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
//                             <polyline points="22,6 12,13 2,6" />
//                           </svg>
//                           Contact via Gmail
//                         </button>
//                       </div>
//                     </div>

//                     {/* Expanded details */}
//                     {isExpanded && (
//                       <div className="px-5 pb-5 border-t border-gray-50 pt-4">
//                         <div className="grid grid-cols-2 gap-4">
//                           <div>
//                             <p className="text-xs font-medium text-gray-400 mb-2">All skills</p>
//                             <div className="flex flex-wrap gap-1.5">
//                               {c.skills?.map((skill) => (
//                                 <span key={skill} className="bg-gray-100 text-gray-600 text-xs px-2.5 py-0.5 rounded-full">
//                                   {skill}
//                                 </span>
//                               ))}
//                             </div>
//                           </div>
//                           <div>
//                             <p className="text-xs font-medium text-gray-400 mb-2">Contact info</p>
//                             <p className="text-xs text-gray-600">{c.email || "No email"}</p>
//                             <p className="text-xs text-gray-600 mt-1">{c.phone || "No phone"}</p>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";

const ROLES = [
  "react developer",
  "python developer",
  "backend engineer",
  "backend developer",
  "fullstack developer",
  "java developer",
];

const API_BASE = "http://127.0.0.1:8000";

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const getScoreBadge = (score) => {
  if (score >= 80) return { gradient: "from-emerald-400 to-green-500", glow: "shadow-emerald-400/40", label: "Excellent", ring: "ring-emerald-400/30", text: "text-emerald-300" };
  if (score >= 60) return { gradient: "from-blue-400 to-cyan-500", glow: "shadow-blue-400/40", label: "Good", ring: "ring-blue-400/30", text: "text-blue-300" };
  if (score >= 40) return { gradient: "from-amber-400 to-orange-500", glow: "shadow-amber-400/40", label: "Fair", ring: "ring-amber-400/30", text: "text-amber-300" };
  return { gradient: "from-red-400 to-rose-500", glow: "shadow-red-400/40", label: "Low", ring: "ring-red-400/30", text: "text-red-300" };
};

const avatarGradients = [
  "from-violet-500 to-purple-600",
  "from-blue-500 to-cyan-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
];

const rankEmoji = ["🥇", "🥈", "🥉"];

// Floating particle component
function Particle({ style }) {
  return <div className="absolute rounded-full opacity-20 animate-pulse" style={style} />;
}

// Animated score ring
function ScoreRing({ score }) {
  const badge = getScoreBadge(score);
  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
      <svg className="absolute w-14 h-14 -rotate-90" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="none" stroke="#ffffff10" strokeWidth="4" />
        <circle
          cx="24" cy="24" r="20" fill="none" strokeWidth="4"
          stroke="url(#scoreGrad)" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-xs font-bold text-white z-10">{Math.round(score)}</span>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState("");
  const [topN, setTopN] = useState(5);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [jdText, setJdText] = useState("");
  const [extractedReqs, setExtractedReqs] = useState(null);
  const [matchMode, setMatchMode] = useState("role");
  const [expandedCard, setExpandedCard] = useState(null);
  const [flippedCard, setFlippedCard] = useState(null);
  const [visibleCards, setVisibleCards] = useState([]);
  const [apiStatus, setApiStatus] = useState("checking");

  // Check API status on load
  useEffect(() => {
    fetch(`${API_BASE}/`)
      .then(() => setApiStatus("online"))
      .catch(() => setApiStatus("offline"));
  }, []);

  // Animate cards sliding in one by one
  useEffect(() => {
    if (candidates.length > 0) {
      setVisibleCards([]);
      candidates.forEach((_, i) => {
        setTimeout(() => {
          setVisibleCards((prev) => [...prev, i]);
        }, i * 150);
      });
    }
  }, [candidates]);

  const reset = () => {
    setCandidates([]);
    setSearched(false);
    setError("");
    setExtractedReqs(null);
    setExpandedCard(null);
    setFlippedCard(null);
    setVisibleCards([]);
  };

  const handleSearch = async () => {
    if (!role) return;
    setLoading(true);
    reset();
    setSearched(true);
    try {
      const res = await fetch(`${API_BASE}/smart-match`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, top_n: topN }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Something went wrong");
      setCandidates(data.candidates || []);
    } catch (err) {
      setError(err.message || "Failed to connect. Make sure uvicorn is running!");
    } finally {
      setLoading(false);
    }
  };

  const handleJDSearch = async () => {
    if (!jdText.trim()) return;
    setLoading(true);
    reset();
    setSearched(true);
    try {
      const res = await fetch(`${API_BASE}/match-by-jd`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd_text: jdText, top_n: topN }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Something went wrong");
      setCandidates(data.candidates || []);
      setExtractedReqs(data.extracted_requirements || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleContact = (email, name) => {
    const subject = encodeURIComponent(
      `Job Opportunity - ${matchMode === "jd" ? "Open Position" : role.replace(/\b\w/g, (c) => c.toUpperCase())}`
    );
    const body = encodeURIComponent(
      `Hi ${name},\n\nWe came across your profile and would love to connect regarding an exciting opportunity.\n\nBest regards`
    );
    window.open(`mailto:${email}?subject=${subject}&body=${body}`);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden relative">

      {/* Background glow blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-purple-600/10 rounded-full blur-3xl" />
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <Particle key={i} style={{
            width: `${Math.random() * 6 + 4}px`,
            height: `${Math.random() * 6 + 4}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            background: ["#a78bfa", "#60a5fa", "#34d399", "#f472b6"][i % 4],
            animationDuration: `${Math.random() * 3 + 2}s`,
            animationDelay: `${Math.random() * 2}s`,
          }} />
        ))}
      </div>

      {/* Navbar */}
      <nav className="relative z-20 border-b border-white/10 bg-gray-950/80 backdrop-blur-xl px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/40">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">AI Resume Matcher</h1>
              <p className="text-xs text-gray-500">Groq LLaMA + FAISS</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <span className={`w-2 h-2 rounded-full ${apiStatus === "online" ? "bg-emerald-400 shadow-lg shadow-emerald-400/60 animate-pulse" : apiStatus === "offline" ? "bg-red-400" : "bg-amber-400 animate-pulse"}`} />
            <span className="text-xs text-gray-400">
              {apiStatus === "online" ? "API online" : apiStatus === "offline" ? "API offline" : "Checking..."}
            </span>
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-10">

        {/* Hero */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black mb-3">
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Find the perfect candidate
            </span>
          </h2>
          <p className="text-gray-400 text-sm">Search by role or paste a job description — AI does the rest</p>
        </div>

        {/* Main Search Card */}
        <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-white/10 p-6 mb-6 shadow-2xl shadow-violet-500/10">
          {/* Card glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/5 to-blue-500/5 pointer-events-none" />

          {/* Mode Toggle */}
          <div className="flex gap-2 mb-6 bg-gray-800/60 p-1 rounded-2xl w-fit border border-white/5">
            {[
              { key: "role", label: "🎯 Role based" },
              { key: "jd", label: "📄 Job description" },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => { setMatchMode(key); reset(); }}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  matchMode === key
                    ? "bg-gradient-to-r from-violet-500 to-blue-500 text-white shadow-lg shadow-violet-500/30 scale-105"
                    : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Role based */}
          {matchMode === "role" && (
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-400 mb-2">Select role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/60 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all cursor-pointer"
                >
                  <option value="" className="bg-gray-800">Choose a role...</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r} className="bg-gray-800">{r.replace(/\b\w/g, (c) => c.toUpperCase())}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2">Top N</label>
                <select
                  value={topN}
                  onChange={(e) => setTopN(Number(e.target.value))}
                  className="px-4 py-3 rounded-xl bg-gray-800/60 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all cursor-pointer"
                >
                  {[3, 5, 10].map((n) => <option key={n} value={n} className="bg-gray-800">{n}</option>)}
                </select>
              </div>
              <button
                onClick={handleSearch}
                disabled={!role || loading}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  role && !loading
                    ? "bg-gradient-to-r from-violet-500 to-blue-500 hover:from-violet-400 hover:to-blue-400 text-white shadow-lg shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-105 active:scale-95"
                    : "bg-gray-800 text-gray-500 cursor-not-allowed"
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Searching...
                  </span>
                ) : "Search →"}
              </button>
            </div>
          )}

          {/* JD based */}
          {matchMode === "jd" && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2">Paste job description</label>
                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="e.g. We are looking for a React developer with 4+ years experience, strong TypeScript and Next.js skills..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/60 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all resize-none"
                />
              </div>
              <div className="flex gap-3 items-center justify-end">
                <select
                  value={topN}
                  onChange={(e) => setTopN(Number(e.target.value))}
                  className="px-4 py-3 rounded-xl bg-gray-800/60 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all cursor-pointer"
                >
                  {[3, 5, 10].map((n) => <option key={n} value={n} className="bg-gray-800">{n}</option>)}
                </select>
                <button
                  onClick={handleJDSearch}
                  disabled={!jdText.trim() || loading}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    jdText.trim() && !loading
                      ? "bg-gradient-to-r from-violet-500 to-blue-500 hover:from-violet-400 hover:to-blue-400 text-white shadow-lg shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-105 active:scale-95"
                      : "bg-gray-800 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Analyzing...
                    </span>
                  ) : "Find candidates →"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Extracted Requirements */}
        {extractedReqs && matchMode === "jd" && (
          <div className="bg-violet-500/10 border border-violet-500/20 rounded-2xl p-4 mb-5 backdrop-blur-sm shadow-lg shadow-violet-500/10">
            <p className="text-xs font-semibold text-violet-300 mb-3">✨ AI extracted from your JD:</p>
            <div className="flex flex-wrap gap-2">
              {extractedReqs.required_skills?.map((s) => (
                <span key={s} className="bg-gradient-to-r from-violet-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow shadow-violet-500/30">{s}</span>
              ))}
              {extractedReqs.preferred_skills?.map((s) => (
                <span key={s} className="bg-violet-500/20 text-violet-300 text-xs px-3 py-1 rounded-full border border-violet-500/30">{s}</span>
              ))}
              {extractedReqs.experience_years > 0 && (
                <span className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30 font-medium">
                  {extractedReqs.experience_years}+ years
                </span>
              )}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mb-5 flex items-start gap-3 shadow-lg shadow-red-500/10">
            <span className="text-xl">⚠️</span>
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-900/60 rounded-3xl border border-white/5 p-5 animate-pulse">
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 bg-gray-800 rounded-full" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-gray-800 rounded-full w-1/3" />
                    <div className="h-3 bg-gray-800/60 rounded-full w-1/2" />
                    <div className="flex gap-2 mt-2">
                      {[1, 2, 3].map((j) => (
                        <div key={j} className="h-6 bg-gray-800/40 rounded-full w-16" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && searched && candidates.length === 0 && !error && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 animate-bounce">🔍</div>
            <p className="text-gray-400 text-sm">No candidates found.</p>
            <p className="text-gray-600 text-xs mt-1">Try a different role or add more resumes.</p>
          </div>
        )}

        {/* Results */}
        {!loading && candidates.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <p className="text-xs text-gray-500">
                <span className="text-white font-semibold">{candidates.length} candidates</span> matched
              </p>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            <div className="space-y-4">
              {candidates.map((c, i) => {
                const score = c.final_score ?? c.score ?? 0;
                const badge = getScoreBadge(score);
                const avatarGrad = avatarGradients[i % avatarGradients.length];
                const isVisible = visibleCards.includes(i);
                const isExpanded = expandedCard === i;
                const isFlipped = flippedCard === i;

                return (
                  <div
                    key={c.file}
                    style={{
                      transform: isVisible ? "translateX(0) scale(1)" : "translateX(-40px) scale(0.96)",
                      opacity: isVisible ? 1 : 0,
                      transition: `all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.05}s`,
                    }}
                  >
                    {/* Card flip container */}
                    <div style={{ perspective: "1000px" }}>
                      <div
                        style={{
                          transformStyle: "preserve-3d",
                          transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
                          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                          position: "relative",
                          minHeight: isFlipped ? "220px" : "auto",
                        }}
                      >
                        {/* FRONT of card */}
                        <div
                          className={`bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-white/10 shadow-xl transition-all duration-300 hover:border-violet-500/30 hover:shadow-violet-500/20 ${isFlipped ? "absolute inset-0" : ""}`}
                          style={{ backfaceVisibility: "hidden" }}
                        >
                          <div className="p-5">
                            <div className="flex items-start gap-4">
                              {/* Score ring + Avatar */}
                              <div className="relative flex-shrink-0">
                                <ScoreRing score={score} />
                                <div className={`absolute inset-0 flex items-center justify-center`}>
                                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarGrad} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
                                    {getInitials(c.name)}
                                  </div>
                                </div>
                                {i < 3 && (
                                  <span className="absolute -top-2 -right-2 text-base">{rankEmoji[i]}</span>
                                )}
                              </div>

                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <h3 className="text-sm font-bold text-white">{c.name}</h3>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                      {c.current_role || "Role not specified"} · {c.experience_years || 0} yrs
                                    </p>
                                    {/* Badge below name */}
                                    <span className={`mt-2 inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${badge.gradient} text-white shadow-lg ${badge.glow}`}>
                                      {badge.label}
                                    </span>
                                  </div>
                                  {/* Right - big score */}
                                  <div className="text-center bg-white/5 border border-white/10 rounded-2xl px-4 py-2 flex-shrink-0">
                                    <p className="text-xs text-gray-500">Score</p>
                                    <p className={`text-2xl font-black ${badge.text}`}>{Math.round(score)}</p>
                                    <p className="text-xs text-gray-600">/100</p>
                                  </div>
                                </div>

                                {/* Score breakdown */}
                                <div className="flex gap-4 mt-3">
                                  {c.rule_score !== undefined && (
                                    <div className="bg-white/5 rounded-xl px-3 py-1.5 border border-white/5">
                                      <p className="text-xs text-gray-500">Rule</p>
                                      <p className="text-sm font-bold text-violet-300">{Math.round(c.rule_score)}</p>
                                    </div>
                                  )}
                                  {c.embedding_score !== undefined && (
                                    <div className="bg-white/5 rounded-xl px-3 py-1.5 border border-white/5">
                                      <p className="text-xs text-gray-500">Semantic</p>
                                      <p className="text-sm font-bold text-blue-300">{Math.round(c.embedding_score)}</p>
                                    </div>
                                  )}
                                  {c.score !== undefined && c.rule_score === undefined && (
                                    <div className="bg-white/5 rounded-xl px-3 py-1.5 border border-white/5">
                                      <p className="text-xs text-gray-500">Score</p>
                                      <p className="text-sm font-bold text-violet-300">{Math.round(c.score)}</p>
                                    </div>
                                  )}
                                </div>

                                {/* Matched skills */}
                                {c.matched_skills?.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 mt-3">
                                    {c.matched_skills.map((skill) => (
                                      <span key={skill} className="bg-emerald-500/10 text-emerald-400 text-xs px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-medium">
                                        ✓ {skill}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Expanded details (slide down) */}
                            <div
                              style={{
                                maxHeight: isExpanded ? "300px" : "0",
                                overflow: "hidden",
                                transition: "max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                              }}
                            >
                              <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-xs font-semibold text-gray-400 mb-2">All skills</p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {c.skills?.map((skill) => (
                                      <span key={skill} className="bg-white/5 text-gray-300 text-xs px-2.5 py-0.5 rounded-full border border-white/10">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-gray-400 mb-2">Contact info</p>
                                  <p className="text-xs text-gray-300 mb-1">📧 {c.email || "No email"}</p>
                                  <p className="text-xs text-gray-300">📞 {c.phone || "No phone"}</p>
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => setExpandedCard(isExpanded ? null : i)}
                                  className="text-xs text-gray-500 hover:text-violet-400 transition-colors flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-violet-500/10"
                                >
                                  <span style={{ display: "inline-block", transition: "transform 0.3s", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}>▼</span>
                                  {isExpanded ? "Hide" : "Details"}
                                </button>
                                <button
                                  onClick={() => setFlippedCard(isFlipped ? null : i)}
                                  className="text-xs text-gray-500 hover:text-blue-400 transition-colors flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-blue-500/10"
                                >
                                  🔄 Flip card
                                </button>
                              </div>
                              <button
                                onClick={() => handleContact(c.email, c.name)}
                                disabled={!c.email}
                                className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                  c.email
                                    ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-400 border border-blue-500/30 hover:from-blue-500/30 hover:to-cyan-500/30 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105 active:scale-95"
                                    : "bg-gray-800/40 text-gray-600 cursor-not-allowed border border-white/5"
                                }`}
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                  <polyline points="22,6 12,13 2,6" />
                                </svg>
                                Contact via Gmail
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* BACK of card (flip side) */}
                        <div
                          className="absolute inset-0 bg-gradient-to-br from-violet-900/90 to-blue-900/90 backdrop-blur-xl rounded-3xl border border-violet-500/30 shadow-xl shadow-violet-500/20 p-5"
                          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                        >
                          <div className="h-full flex flex-col justify-between">
                            <div>
                              <div className="flex items-center gap-3 mb-4">
                                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarGrad} flex items-center justify-center text-sm font-bold text-white shadow-lg`}>
                                  {getInitials(c.name)}
                                </div>
                                <div>
                                  <h3 className="text-sm font-bold text-white">{c.name}</h3>
                                  <p className="text-xs text-violet-300">{c.current_role}</p>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white/10 rounded-xl p-3">
                                  <p className="text-xs text-violet-300 mb-1">Experience</p>
                                  <p className="text-lg font-black text-white">{c.experience_years || 0} <span className="text-xs font-normal text-gray-300">years</span></p>
                                </div>
                                <div className="bg-white/10 rounded-xl p-3">
                                  <p className="text-xs text-blue-300 mb-1">Match score</p>
                                  <p className="text-lg font-black text-white">{Math.round(score)}<span className="text-xs font-normal text-gray-300">/100</span></p>
                                </div>
                                <div className="bg-white/10 rounded-xl p-3 col-span-2">
                                  <p className="text-xs text-gray-300 mb-1">Email</p>
                                  <p className="text-xs text-white">{c.email || "Not available"}</p>
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => setFlippedCard(null)}
                              className="mt-3 w-full py-2 rounded-xl bg-white/10 text-xs text-gray-300 hover:bg-white/20 transition border border-white/10"
                            >
                              ← Flip back
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}