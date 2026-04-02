import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Upper-intermediate'; 
const TEST_UNIT = '5'; 

// Using your perfect Unit 1 Webhook to ensure 50-answer sync
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec'; 
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" cy="9" x2="9" y2="15"/><line x1="9" cy="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: "grammar",
      title: "GRAMMAR",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "g1", text: "1. If I ________ tomorrow, I’d definitely come surfing with you.", options: ["didn’t work", "wasn’t working", "’m not working"], correct: 1, explanation: "Continuous form in the 2nd conditional is used for a specific plan/action at a point in the future." },
        { id: "g2", text: "2. We’d go by bike unless it ________.", options: ["rains", "would rain", "rained"], correct: 2, explanation: "In 2nd conditional 'unless' clauses, we use the past simple." },
        { id: "g3", text: "3. If I ________ feeling so tired, I’d finish painting the room now.", options: ["wasn’t", "wouldn’t be", "’m not"], correct: 0, explanation: "Second conditional uses 'if + past simple' to talk about an imaginary present situation." },
        { id: "g4", text: "4. I wouldn’t go mountaineering if I ________ enjoy it so much.", options: ["wouldn’t", "didn’t", "don’t"], correct: 1, explanation: "Standard 2nd conditional structure: 'If + past simple, would + verb'." },
        { id: "g5", text: "5. If I ________ you, I wouldn’t buy that house.", options: ["am", "was", "were"], correct: 2, explanation: "We use 'were' instead of 'was' in the phrase 'If I were you' for giving advice." },
        { id: "g6", text: "6. Bob’s very shy. If you didn’t know him, you ________ he was unfriendly.", options: ["might think", "thought", "’ll think"], correct: 0, explanation: "We use 'might' in the result clause to express possibility in the second conditional." },
        { id: "g7", text: "7. I ________ Susan if I’d arrived ten minutes later.", options: ["hadn’t met", "wouldn’t have met", "didn’t meet"], correct: 1, explanation: "Third conditional result clause: 'would have + past participle'." },
        { id: "g8", text: "8. We wouldn’t have missed the flight if we ________ on time.", options: ["had left", "would have left", "left"], correct: 0, explanation: "Third conditional 'if' clause: 'if + past perfect'." },
        { id: "g9", text: "9. If you hadn’t annoyed Liz so much, she ________ rude to you.", options: ["hadn’t been", "wouldn’t have been", "wouldn’t be"], correct: 2, explanation: "Mixed conditional: A past action ('hadn't annoyed') has a result in the present ('wouldn't be')." },
        { id: "g10", text: "10. You’d have understood if you ________ when he explained it all.", options: ["were listening", "’d been listening", "listened"], correct: 1, explanation: "Third conditional continuous focuses on the duration of an action in the past." },
        { id: "g11", text: "11. If I’d taken your advice, I ________ so many problems now.", options: ["wouldn’t have had", "wouldn’t have", "didn’t have"], correct: 1, explanation: "Mixed conditional: Past condition ('if I'd taken') with a present result ('wouldn't have now')." },
        { id: "g12", text: "12. We wouldn’t be living here if the house ________ so little.", options: ["hadn’t cost", "wouldn’t cost", "didn’t cost"], correct: 0, explanation: "Mixed conditional: Present result ('wouldn't be living') based on a past condition ('hadn't cost')." },
        { id: "g13", text: "13. If he’d enjoyed working here he ________ for another company now.", options: ["didn’t work", "wouldn’t be working", "wouldn’t have worked"], correct: 1, explanation: "Mixed conditional for an ongoing present situation." },
        { id: "g14", text: "14. I wish my room ________ so small! It’s difficult to keep it tidy.", options: ["weren’t", "wouldn’t be", "isn’t"], correct: 0, explanation: "Wish + past simple expresses a desire for a present situation to be different." },
        { id: "g15", text: "15. I wish I ________ to that new restaurant. The food was very disappointing.", options: ["wouldn’t have gone", "hadn’t gone", "didn’t go"], correct: 1, explanation: "Wish + past perfect expresses regret about a past situation." },
        { id: "g16", text: "16. I wish I ________ the guitar. I’d love to play some of my favourite songs.", options: ["had played", "could play", "would play"], correct: 1, explanation: "Wish + could expresses a desire for an ability we don't have." },
        { id: "g17", text: "17. We wish we ________ to the same place as you on holiday. It sounds fantastic.", options: ["’d gone", "went", "would go"], correct: 0, explanation: "Regret about a past holiday uses the past perfect." },
        { id: "g18", text: "18. I wish I ________ smaller feet – it’s difficult to find shoes my size!", options: ["had", "would have", "didn’t have"], correct: 0, explanation: "Wish + past simple for a physical state in the present." },
        { id: "g19", text: "19. Don’t you sometimes wish you ________ work?", options: ["wouldn’t have to", "wouldn’t", "didn’t have to"], correct: 2, explanation: "Wish + didn't have to for present obligation." },
        { id: "g20", text: "20. If only we ________ our swimming costumes! Lots of people were swimming in the sea.", options: ["took", "’d taken", "would have taken"], correct: 1, explanation: "'If only' works like 'I wish'; here it expresses a past regret." }
      ]
    },
    {
      id: "vocabulary",
      title: "VOCABULARY",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "v1", text: "1. sad because of not enough social contact", options: ["homesick", "offended", "lonely"], correct: 2, explanation: "Lonely means feeling sad because you are alone." },
        { id: "v2", text: "2. very surprised by some unexpected news", options: ["furious", "stunned", "confused"], correct: 1, explanation: "Stunned means so shocked that you cannot react." },
        { id: "v3", text: "3. very angry", options: ["miserable", "devastated", "furious"], correct: 2, explanation: "Furious is a synonym for very angry." },
        { id: "v4", text: "4. very surprised", options: ["thrilled", "astonished", "delighted"], correct: 1, explanation: "Astonished means very surprised." },
        { id: "v5", text: "5. very glad that a problem has been solved", options: ["relieved", "disappointed", "shocked"], correct: 0, explanation: "Relieved means feeling happy because something unpleasant has stopped." },
        { id: "v6", text: "6. bored or unhappy", options: ["upset", "fed up", "exhausted"], correct: 1, explanation: "Fed up means bored or unhappy with a situation." },
        { id: "v7", text: "7. very pleased", options: ["grateful", "delighted", "glad"], correct: 1, explanation: "Delighted means extremely pleased." },
        { id: "v8", text: "8. thankful for what someone has done for you", options: ["inspired", "overwhelmed", "grateful"], correct: 2, explanation: "Grateful means feeling or showing thanks." },
        { id: "v9", text: "9. not knowing what to do or say because of strong emotion", options: ["amazed", "desperate", "overwhelmed"], correct: 2, explanation: "Overwhelmed means to have such a strong emotional effect that it is difficult to resist." },
        { id: "v10", text: "10. feeling bad about having done something wrong", options: ["embarrassed", "guilty", "nervous"], correct: 1, explanation: "Guilty means feeling bad because you have done something wrong." },
        { id: "v11", text: "11. These days my feelings of frustration often ________ me.", options: ["overwhelmed", "overwhelming", "overwhelm"], correct: 2, explanation: "Subject + verb agreement for present habits." },
        { id: "v12", text: "12. You looked absolutely ________ when you heard the news.", options: ["stunning", "stun", "stunned"], correct: 2, explanation: "Use the -ed adjective to describe how someone feels." },
        { id: "v13", text: "13. It was ________ to have to admit that I didn’t know the answer.", options: ["embarrassed", "embarrassing", "embarrass"], correct: 1, explanation: "Use the -ing adjective to describe the situation." },
        { id: "v14", text: "14. Were you ________ when Jim said that he didn’t think he needed you to come?", options: ["offending", "offended", "offend"], correct: 1, explanation: "Offended means feeling upset or insulted." },
        { id: "v15", text: "15. Peter’s job is extremely ________ and he has to work such long hours.", options: ["stressing", "stressed", "stressful"], correct: 2, explanation: "Stressful is the standard adjective for a difficult job." },
        { id: "v16", text: "16. I was ________ when I found out that Annie had resigned from her job.", options: ["shocked", "shocks", "shocking"], correct: 0, explanation: "Shocked describes the person's feeling." },
        { id: "v17", text: "17. I sometimes feel ________ when the weather is bad.", options: ["depressed", "depresses", "depressing"], correct: 0, explanation: "Depressed describes the person's feeling." },
        { id: "v18", text: "18. It was ________ when there was a bit missing from the bed I was trying to put together.", options: ["annoyed", "annoy", "annoying"], correct: 2, explanation: "Annoying describes the situation." },
        { id: "v19", text: "19. I feel ________ after that lecture. I think I’ll write my essay this afternoon.", options: ["inspired", "inspire", "inspiring"], correct: 0, explanation: "Inspired describes the feeling of motivation." },
        { id: "v20", text: "20. It’s ________ when people call you at home to try and sell you something.", options: ["infuriated", "infuriating", "furious"], correct: 1, explanation: "Infuriating describes a very annoying situation." }
      ]
    },
    {
      id: "pronunciation",
      title: "PRONUNCIATION",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "p1", text: "41. Which word has a different sound?", options: ["st<b>U</b>nned", "fr<b>U</b>strate", "inf<b>U</b>riate"], correct: 2, explanation: "'Stunned' and 'frustrate' have the /ʌ/ sound; 'infuriate' has /jʊ/." },
        { id: "p2", text: "42. Which word has a different sound?", options: ["spe<b>CI</b>es", "ra<b>TI</b>onal", "choi<b>CE</b>"], correct: 2, explanation: "'Species' and 'rational' have the /ʃ/ sound; 'choice' has /s/." },
        { id: "p3", text: "43. Which word has a different sound?", options: ["manag<b>EA</b>ble", "insp<b>I</b>re", "thr<b>I</b>lled"], correct: 1, explanation: "'Manageable' and 'thrilled' have the /ɪ/ sound; 'inspire' has /aɪ/." },
        { id: "p4", text: "44. Which word has a different sound?", options: ["hyst<b>E</b>rical", "gu<b>I</b>lty", "terr<b>I</b>fying"], correct: 2, explanation: "'Hysterical' and 'guilty' have the /ɪ/ sound; 'terrifying' has /aɪ/." },
        { id: "p5", text: "45. Which word has a different sound?", options: ["pr<b>OU</b>d", "exh<b>AU</b>sting", "th<b>OUGH</b>tful"], correct: 0, explanation: "'Proud' has the /aʊ/ sound; the others have /ɔ:/." },
        { id: "p6", text: "46. Which is the correctly stressed syllable?", options: ["as<b>TON</b>ished", "<b>AS</b>tonished", "astoni<b>SHED</b>"], correct: 0, explanation: "Stress is on the second syllable: as-TON-ished." },
        { id: "p7", text: "47. Which is the correctly stressed syllable?", options: ["disap<b>POINT</b>ed", "<b>DIS</b>appointed", "disappoin<b>TED</b>"], correct: 0, explanation: "Stress is on the third syllable: dis-ap-POINT-ed." },
        { id: "p8", text: "48. Which is the correctly stressed syllable?", options: ["ex<b>HAUST</b>ed", "<b>EX</b>hausted", "exhaus<b>TED</b>"], correct: 0, explanation: "Stress is on the second syllable: ex-HAUST-ed." },
        { id: "p9", text: "49. Which is the correctly stressed syllable?", options: ["em<b>BARR</b>assed", "<b>EM</b>barrassed", "embarras<b>SED</b>"], correct: 0, explanation: "Stress is on the second syllable: em-BARR-assed." },
        { id: "p10", text: "50. Which is the correctly stressed syllable?", options: ["<b>DEV</b>astated", "devas<b>TA</b>ted", "devasta<b>TED</b>"], correct: 0, explanation: "Stress is on the first syllable: DEV-as-ta-ted." }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestionsCount = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section => 
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestionsCount));
      formData.append('percentage', ((scoreVal / totalQuestionsCount) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray)); 
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestionsCount}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center">
                  <h3 className="text-xl font-bold text-indigo-900 uppercase tracking-wide">{section.title}</h3>
                  <p className="text-sm text-slate-500 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50 font-medium'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span> 
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border-4 border-indigo-100 relative">
              <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestionsCount}</span></div>
              <p className="text-2xl font-bold text-slate-700 uppercase tracking-tight">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-200 uppercase tracking-widest text-xs shadow-sm"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-900 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-200 bg-emerald-50/30' : 'border-red-200 bg-red-50/30'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = "border-slate-200 text-slate-500 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold shadow-sm scale-105";
                                else if (isThisSelected) style = "bg-red-100 border-red-500 text-red-900 font-bold";
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase">{['A','B','C'][i]}.</span> 
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border shadow-sm text-sm text-slate-700 font-medium">
                              <span className="font-black text-indigo-900 uppercase text-xs tracking-wider not-italic">Explanation:</span> 
                              <p className="mt-1 text-slate-600 text-left italic font-medium">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}