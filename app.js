/* ============================================================
   LifeLens – AI-Powered Decision Simulator
   app.js — Full interactive logic
   ============================================================ */

'use strict';

// ===================== DATA =====================

const SCENARIOS = {
  career: {
    label: 'Career',
    icon: '🚀',
    color: '#7C3AED',
    sliders: [
      { id: 'ambition',    name: 'Ambition Level',       min: 0, max: 100, default: 65, desc: 'How aggressively you pursue career growth', color: '#A78BFA' },
      { id: 'skill_inv',   name: 'Skill Investment',     min: 0, max: 100, default: 55, desc: 'Hours per week dedicated to learning', color: '#7C3AED' },
      { id: 'networking',  name: 'Networking Effort',    min: 0, max: 100, default: 40, desc: 'Time spent building professional connections', color: '#6366F1' },
      { id: 'risk_taking', name: 'Risk Tolerance',       min: 0, max: 100, default: 50, desc: 'Willingness to take career risks & bold moves', color: '#8B5CF6' },
      { id: 'wl_balance',  name: 'Work-Life Balance',    min: 0, max: 100, default: 60, desc: 'Priority given to personal life', color: '#06B6D4' },
      { id: 'education',   name: 'Further Education',    min: 0, max: 100, default: 30, desc: 'Investment in degrees / certifications', color: '#22D3EE' },
    ],
    treeNodes: [
      { id: 'root',  label: 'Current\nPosition',    x: 0.5,  y: 0.08, color: '#7C3AED', type: 'root' },
      { id: 'promo', label: 'Promotion\nPath',       x: 0.25, y: 0.3,  color: '#5B21B6', type: 'primary' },
      { id: 'entre', label: 'Entrepreneur\nship',    x: 0.75, y: 0.3,  color: '#F59E0B', type: 'risky' },
      { id: 'skill', label: 'Skill-Up\n& Switch',   x: 0.5,  y: 0.3,  color: '#06B6D4', type: 'alternate' },
      { id: 'senior',label: 'Senior\nManager',       x: 0.15, y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'cdir',  label: 'C-Suite\nDirector',     x: 0.35, y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'startup',label:'Series A\nStartup',     x: 0.65, y: 0.55, color: '#F59E0B', type: 'risky' },
      { id: 'fail',  label: 'Learning\nExperience',  x: 0.85, y: 0.55, color: '#EF4444', type: 'risky' },
      { id: 'newrole',label:'Dream\nRole',           x: 0.5,  y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'exit1', label: 'Financial\nFreedom',    x: 0.1,  y: 0.78, color: '#10B981', type: 'optimal' },
      { id: 'exit2', label: 'Legacy\nImpact',        x: 0.3,  y: 0.78, color: '#7C3AED', type: 'primary' },
      { id: 'exit3', label: 'Unicorn\nFounder',      x: 0.6,  y: 0.78, color: '#F59E0B', type: 'risky' },
      { id: 'exit4', label: 'Portfolio\nCareer',     x: 0.85, y: 0.78, color: '#06B6D4', type: 'alternate' },
    ],
    treeEdges: [
      ['root','promo'],['root','skill'],['root','entre'],
      ['promo','senior'],['promo','cdir'],
      ['entre','startup'],['entre','fail'],
      ['skill','newrole'],
      ['senior','exit1'],['cdir','exit2'],
      ['startup','exit3'],['fail','exit4'],['newrole','exit2'],['newrole','exit4']
    ],
    outcomes: ['Income','Happiness','Stability','Growth','Impact','Freedom'],
    insightFn: (vals) => {
      const { ambition, skill_inv, networking, risk_taking, wl_balance } = vals;
      if (ambition > 75 && risk_taking > 70) return "🔥 High ambition + risk tolerance — entrepreneurial path is your strongest signal. Expect volatile but potentially massive rewards.";
      if (skill_inv > 70 && networking > 65) return "💡 You're investing heavily in skills + network. A strategic career switch could unlock 2x salary within 3 years.";
      if (wl_balance > 75) return "🌿 You value balance highly. This path leads to sustainable satisfaction, though income growth may be moderate — but your wellbeing wins.";
      if (ambition > 60 && networking < 35) return "⚠️ High ambition with low networking is a common blind spot. Building relationships could accelerate your timeline by 40%.";
      return "📊 Your parameters suggest a steady upward trajectory. Focus on skill investment to unlock the next gear.";
    },
    calcOutcome: (vals) => {
      const { ambition, skill_inv, networking, risk_taking, wl_balance, education } = vals;
      return {
        Income:    Math.round((ambition * 0.4 + risk_taking * 0.3 + networking * 0.2 + education * 0.1)),
        Happiness: Math.round((wl_balance * 0.5 + ambition * 0.2 + skill_inv * 0.3)),
        Stability: Math.round(((100 - risk_taking) * 0.4 + wl_balance * 0.3 + (100 - ambition) * 0.3)),
        Growth:    Math.round((skill_inv * 0.4 + ambition * 0.3 + education * 0.3)),
        Impact:    Math.round((networking * 0.4 + ambition * 0.3 + risk_taking * 0.3)),
        Freedom:   Math.round((wl_balance * 0.4 + (100 - ambition) * 0.3 + risk_taking * 0.3)),
      };
    },
    projFn: (vals, years) => {
      const { ambition, risk_taking, skill_inv } = vals;
      const base = 40000 + ambition * 300;
      const growthRate = (skill_inv * 0.004 + ambition * 0.003 + risk_taking * 0.002);
      return Array.from({ length: years }, (_, i) => ({
        year: `Yr ${i+1}`,
        current: Math.round(base * Math.pow(1 + growthRate * 0.5, i)),
        optimal: Math.round(base * Math.pow(1 + growthRate, i)),
        risky:   Math.round(base * Math.pow(1 + growthRate * 1.5, i) * (1 + (Math.random()-0.5) * 0.2)),
      }));
    },
  },

  finance: {
    label: 'Finance',
    icon: '💰',
    color: '#10B981',
    sliders: [
      { id: 'savings_rate',  name: 'Savings Rate',       min: 0, max: 100, default: 30, desc: '% of income saved each month', color: '#10B981' },
      { id: 'investment',    name: 'Investment Risk',     min: 0, max: 100, default: 50, desc: 'Aggressiveness of investment portfolio', color: '#34D399' },
      { id: 'debt_mgmt',     name: 'Debt Management',    min: 0, max: 100, default: 60, desc: 'How proactively you manage and reduce debt', color: '#06B6D4' },
      { id: 'passive_inc',   name: 'Passive Income',     min: 0, max: 100, default: 20, desc: 'Effort put into passive income streams', color: '#22D3EE' },
      { id: 'lifestyle_inf', name: 'Lifestyle Inflation',min: 0, max: 100, default: 40, desc: 'Tendency to increase spending as income grows', color: '#F59E0B' },
      { id: 'emergency_f',   name: 'Emergency Fund',     min: 0, max: 100, default: 55, desc: 'Months of expenses covered by emergency fund', color: '#A78BFA' },
    ],
    treeNodes: [
      { id: 'root',    label: 'Current\nFinancials',  x: 0.5,  y: 0.08, color: '#10B981', type: 'root' },
      { id: 'save',    label: 'Aggressive\nSaving',   x: 0.2,  y: 0.3,  color: '#5B21B6', type: 'primary' },
      { id: 'invest',  label: 'Growth\nInvesting',    x: 0.5,  y: 0.3,  color: '#F59E0B', type: 'risky' },
      { id: 'passive', label: 'Passive\nIncome',      x: 0.8,  y: 0.3,  color: '#06B6D4', type: 'alternate' },
      { id: 'fire',    label: 'F.I.R.E\nGoal',        x: 0.1,  y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'retire',  label: 'Early\nRetirement',    x: 0.3,  y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'wealth',  label: 'Wealth\nBuilding',     x: 0.5,  y: 0.55, color: '#F59E0B', type: 'risky' },
      { id: 're',      label: 'Real Estate\nPortfolio',x:0.7,  y: 0.55, color: '#06B6D4', type: 'alternate' },
      { id: 'freedom', label: 'Financial\nFreedom',   x: 0.2,  y: 0.78, color: '#10B981', type: 'optimal' },
      { id: 'legacy',  label: 'Generational\nWealth', x: 0.5,  y: 0.78, color: '#7C3AED', type: 'primary' },
      { id: 'passive2',label: 'Cashflow\nMachine',    x: 0.8,  y: 0.78, color: '#06B6D4', type: 'alternate' },
    ],
    treeEdges: [
      ['root','save'],['root','invest'],['root','passive'],
      ['save','fire'],['save','retire'],
      ['invest','wealth'],['invest','re'],
      ['passive','re'],['passive','passive2'],
      ['fire','freedom'],['retire','freedom'],['wealth','legacy'],['re','legacy'],['re','passive2']
    ],
    outcomes: ['Wealth','Security','Freedom','Growth','Stress','Legacy'],
    insightFn: (vals) => {
      const { savings_rate, investment, lifestyle_inf, passive_inc } = vals;
      if (savings_rate > 40 && lifestyle_inf < 30) return "💎 Exceptional financial discipline! At this rate, FIRE (Financial Independence, Retire Early) is achievable in 12-15 years.";
      if (investment > 70 && savings_rate < 20) return "⚠️ High investment risk with low savings creates vulnerability. Build a 6-month emergency fund before scaling investments.";
      if (passive_inc > 60) return "🌊 Strong passive income focus — this is the wealth multiplier. Diversify across 3+ streams for resilience.";
      if (lifestyle_inf > 70) return "🚨 Lifestyle inflation is your biggest wealth threat. Automating savings before spending is the proven antidote.";
      return "💡 Balanced approach detected. Increase savings rate by just 5% to dramatically compound long-term outcomes.";
    },
    calcOutcome: (vals) => {
      const { savings_rate, investment, debt_mgmt, passive_inc, lifestyle_inf, emergency_f } = vals;
      return {
        Wealth:   Math.round((savings_rate * 0.35 + investment * 0.3 + passive_inc * 0.25 + debt_mgmt * 0.1)),
        Security: Math.round((emergency_f * 0.4 + debt_mgmt * 0.3 + (100-investment) * 0.3)),
        Freedom:  Math.round((passive_inc * 0.4 + savings_rate * 0.3 + (100-lifestyle_inf) * 0.3)),
        Growth:   Math.round((investment * 0.4 + savings_rate * 0.3 + passive_inc * 0.3)),
        Stress:   Math.round(((100-debt_mgmt) * 0.4 + (100-emergency_f) * 0.3 + lifestyle_inf * 0.3)),
        Legacy:   Math.round((savings_rate * 0.3 + investment * 0.3 + passive_inc * 0.4)),
      };
    },
    projFn: (vals, years) => {
      const { savings_rate, investment } = vals;
      const base = 10000;
      const r = investment * 0.001 + 0.04;
      const monthlyContrib = savings_rate * 20;
      return Array.from({ length: years }, (_, i) => ({
        year: `Yr ${i+1}`,
        current: Math.round(base * Math.pow(1+r*0.5, i+1) + monthlyContrib * 12 * i * 0.5),
        optimal: Math.round(base * Math.pow(1+r, i+1) + monthlyContrib * 12 * i),
        risky:   Math.round(base * Math.pow(1+r*1.5, i+1) + monthlyContrib * 15 * i * (1 + Math.sin(i)*0.1)),
      }));
    },
  },

  health: {
    label: 'Health',
    icon: '❤️',
    color: '#EF4444',
    sliders: [
      { id: 'exercise',  name: 'Exercise Frequency', min: 0, max: 100, default: 50, desc: 'Days per week of physical activity', color: '#EF4444' },
      { id: 'nutrition', name: 'Nutrition Quality',  min: 0, max: 100, default: 55, desc: 'Quality of diet and eating habits', color: '#F59E0B' },
      { id: 'sleep',     name: 'Sleep Quality',      min: 0, max: 100, default: 65, desc: 'Average hours and quality of sleep', color: '#7C3AED' },
      { id: 'stress',    name: 'Stress Management',  min: 0, max: 100, default: 45, desc: 'Effectiveness of stress coping strategies', color: '#06B6D4' },
      { id: 'social',    name: 'Social Connection',  min: 0, max: 100, default: 60, desc: 'Quality of relationships and social bonds', color: '#10B981' },
      { id: 'mental',    name: 'Mental Wellness',    min: 0, max: 100, default: 55, desc: 'Investment in mental health practices', color: '#A78BFA' },
    ],
    outcomes: ['Longevity','Energy','Mood','Immunity','Cognitive','Quality'],
    insightFn: (vals) => {
      const { exercise, sleep, stress, nutrition } = vals;
      if (sleep < 40) return "😴 Sleep deprivation is your #1 health liability. Poor sleep negates 60% of exercise benefits and accelerates aging.";
      if (exercise > 70 && nutrition > 65 && sleep > 70) return "🏆 You're in the top 5% of health optimizers. This trajectory adds an estimated 8-12 healthy years to your life.";
      if (stress > 70) return "🧘 Chronic high stress is silently damaging cardiovascular health. Even 10 mins/day of mindfulness shows measurable cortisol reduction.";
      if (exercise < 30) return "⚡ Just 30 minutes of daily movement reduces all-cause mortality by 35%. This single change has the highest ROI.";
      return "✨ Solid foundation! Sleep + nutrition are your biggest multipliers — small improvements compound into massive long-term gains.";
    },
    calcOutcome: (vals) => {
      const { exercise, nutrition, sleep, stress, social, mental } = vals;
      return {
        Longevity:  Math.round((sleep * 0.25 + nutrition * 0.25 + exercise * 0.25 + (100-stress) * 0.25)),
        Energy:     Math.round((sleep * 0.35 + exercise * 0.35 + nutrition * 0.3)),
        Mood:       Math.round((mental * 0.3 + social * 0.3 + sleep * 0.2 + (100-stress) * 0.2)),
        Immunity:   Math.round((nutrition * 0.35 + sleep * 0.3 + exercise * 0.2 + (100-stress) * 0.15)),
        Cognitive:  Math.round((sleep * 0.35 + mental * 0.25 + nutrition * 0.2 + exercise * 0.2)),
        Quality:    Math.round((social * 0.25 + mental * 0.25 + exercise * 0.2 + sleep * 0.3)),
      };
    },
    projFn: (vals, years) => {
      const { exercise, nutrition, sleep } = vals;
      const healthScore = (exercise + nutrition + sleep) / 3;
      return Array.from({ length: years }, (_, i) => ({
        year: `Yr ${i+1}`,
        current: Math.round(healthScore * (1 - i * 0.005)),
        optimal: Math.round(Math.min(100, healthScore * (1 + i * 0.01))),
        risky:   Math.round(Math.max(20, healthScore * (1 - i * 0.02) + (Math.random()-0.5)*5)),
      }));
    },
    treeNodes: [
      { id: 'root',  label: 'Current\nHealth',    x: 0.5,  y: 0.08, color: '#EF4444', type: 'root' },
      { id: 'fit',   label: 'Fitness\nFocus',      x: 0.25, y: 0.3,  color: '#F59E0B', type: 'primary' },
      { id: 'mind',  label: 'Mental\nWellness',    x: 0.75, y: 0.3,  color: '#7C3AED', type: 'alternate' },
      { id: 'nutri', label: 'Nutrition\nOptimize', x: 0.5,  y: 0.3,  color: '#10B981', type: 'alternate' },
      { id: 'ath',   label: 'Athletic\nPeak',      x: 0.15, y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'wl',    label: 'Work-Life\nWellness', x: 0.35, y: 0.55, color: '#06B6D4', type: 'alternate' },
      { id: 'zen',   label: 'Zen\nBalance',        x: 0.65, y: 0.55, color: '#A78BFA', type: 'optimal' },
      { id: 'vitality',label:'Optimal\nVitality',  x: 0.85, y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'long',  label: 'Longevity\n+10yrs',   x: 0.3,  y: 0.78, color: '#10B981', type: 'optimal' },
      { id: 'happy', label: 'Peak\nHappiness',     x: 0.7,  y: 0.78, color: '#7C3AED', type: 'primary' },
    ],
    treeEdges: [
      ['root','fit'],['root','nutri'],['root','mind'],
      ['fit','ath'],['fit','wl'],
      ['mind','zen'],['mind','vitality'],
      ['nutri','wl'],['nutri','vitality'],
      ['ath','long'],['wl','long'],['wl','happy'],['zen','happy'],['vitality','long'],['vitality','happy']
    ],
  },

  education: {
    label: 'Education',
    icon: '🎓',
    color: '#06B6D4',
    sliders: [
      { id: 'study_hrs',  name: 'Study Hours/Week',    min: 0, max: 100, default: 55, desc: 'Weekly hours dedicated to learning', color: '#06B6D4' },
      { id: 'focus',      name: 'Focus Quality',       min: 0, max: 100, default: 60, desc: 'Depth of concentration during study sessions', color: '#22D3EE' },
      { id: 'practical',  name: 'Practical Application',min:0, max: 100, default: 50, desc: 'Real-world projects and application', color: '#10B981' },
      { id: 'mentorship', name: 'Mentorship Access',   min: 0, max: 100, default: 35, desc: 'Quality mentors and guided learning', color: '#7C3AED' },
      { id: 'curiosity',  name: 'Curiosity Index',     min: 0, max: 100, default: 70, desc: 'Intrinsic motivation to explore and learn', color: '#A78BFA' },
      { id: 'credential', name: 'Credentials Pursued', min: 0, max: 100, default: 45, desc: 'Formal degrees and certifications', color: '#F59E0B' },
    ],
    outcomes: ['Knowledge','Skills','Opportunities','Earning','Network','Innovation'],
    insightFn: (vals) => {
      const { study_hrs, focus, practical, mentorship } = vals;
      if (focus > 70 && practical > 65) return "🧠 Deep focus + applied practice is the elite learning formula. You're building compound knowledge that accelerates into expertise.";
      if (mentorship > 65) return "🎯 High mentorship access is your unfair advantage. Research shows mentored learners progress 60% faster than self-guided peers.";
      if (study_hrs > 70 && focus < 40) return "⚠️ Hours without focus is a treadmill. Quality beats quantity — 2 hours deep work > 8 hours distracted.";
      if (practical < 30) return "💡 Theory without practice creates the knowing-doing gap. Add project-based learning to unlock real-world value.";
      return "📚 Solid learning habits forming. Adding mentorship and project work could 3x your skill acquisition speed.";
    },
    calcOutcome: (vals) => {
      const { study_hrs, focus, practical, mentorship, curiosity, credential } = vals;
      return {
        Knowledge:    Math.round((study_hrs * 0.3 + focus * 0.3 + curiosity * 0.4)),
        Skills:       Math.round((practical * 0.4 + focus * 0.3 + study_hrs * 0.3)),
        Opportunities:Math.round((credential * 0.3 + mentorship * 0.4 + practical * 0.3)),
        Earning:      Math.round((credential * 0.35 + practical * 0.3 + mentorship * 0.35)),
        Network:      Math.round((mentorship * 0.5 + credential * 0.3 + curiosity * 0.2)),
        Innovation:   Math.round((curiosity * 0.4 + practical * 0.3 + focus * 0.3)),
      };
    },
    projFn: (vals, years) => {
      const { study_hrs, focus, practical } = vals;
      const learningRate = (study_hrs * 0.3 + focus * 0.4 + practical * 0.3) / 100;
      return Array.from({ length: years }, (_, i) => ({
        year: `Yr ${i+1}`,
        current: Math.round(30000 + 5000 * i * learningRate * 0.8),
        optimal: Math.round(30000 + 5000 * i * learningRate * 1.2),
        risky:   Math.round(30000 + 5000 * i * learningRate * 0.5 + Math.random()*3000),
      }));
    },
    treeNodes: [
      { id: 'root',    label: 'Current\nKnowledge',   x: 0.5,  y: 0.08, color: '#06B6D4', type: 'root' },
      { id: 'formal',  label: 'Formal\nDegree',        x: 0.2,  y: 0.3,  color: '#5B21B6', type: 'primary' },
      { id: 'self',    label: 'Self-Directed\nLearning',x:0.5,  y: 0.3,  color: '#10B981', type: 'alternate' },
      { id: 'boot',    label: 'Bootcamp /\nCertification',x:0.8,y:0.3,  color: '#F59E0B', type: 'risky' },
      { id: 'masters', label: 'Masters\nDegree',       x: 0.1,  y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'ugrad',   label: 'Undergrad\n+ Work',     x: 0.3,  y: 0.55, color: '#06B6D4', type: 'alternate' },
      { id: 'expert',  label: 'Domain\nExpert',        x: 0.5,  y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'skill2',  label: 'High-Demand\nSkills',   x: 0.75, y: 0.55, color: '#F59E0B', type: 'risky' },
      { id: 'thought', label: 'Thought\nLeadership',   x: 0.2,  y: 0.78, color: '#7C3AED', type: 'primary' },
      { id: 'inno',    label: 'Innovation\n& Research', x:0.5,  y: 0.78, color: '#10B981', type: 'optimal' },
      { id: 'hiinc',   label: 'High\nEarning',         x: 0.8,  y: 0.78, color: '#F59E0B', type: 'risky' },
    ],
    treeEdges: [
      ['root','formal'],['root','self'],['root','boot'],
      ['formal','masters'],['formal','ugrad'],
      ['self','expert'],['boot','skill2'],
      ['masters','thought'],['ugrad','thought'],['expert','inno'],['skill2','hiinc'],
      ['inno','hiinc'],['thought','inno']
    ],
  },

  relationship: {
    label: 'Relationship',
    icon: '💑',
    color: '#F43F5E',
    sliders: [
      { id: 'communication', name: 'Communication',      min: 0, max: 100, default: 65, desc: 'Openness and quality of communication', color: '#F43F5E' },
      { id: 'commitment',    name: 'Commitment Level',   min: 0, max: 100, default: 70, desc: 'Depth of emotional investment', color: '#E11D48' },
      { id: 'shared_goals',  name: 'Shared Goals',       min: 0, max: 100, default: 55, desc: 'Alignment on life goals and values', color: '#7C3AED' },
      { id: 'personal_space',name: 'Personal Space',     min: 0, max: 100, default: 50, desc: 'Balance between togetherness and individuality', color: '#06B6D4' },
      { id: 'conflict_res',  name: 'Conflict Resolution',min: 0, max: 100, default: 55, desc: 'Ability to resolve disagreements healthily', color: '#10B981' },
      { id: 'growth',        name: 'Mutual Growth',      min: 0, max: 100, default: 60, desc: 'Supporting each other\'s personal development', color: '#A78BFA' },
    ],
    outcomes: ['Love','Trust','Growth','Stability','Passion','Fulfillment'],
    insightFn: (vals) => {
      const { communication, conflict_res, shared_goals, commitment } = vals;
      if (communication > 75 && conflict_res > 70) return "💞 Exceptional communication + conflict resolution — the two strongest predictors of lasting relationships. You're building something rare.";
      if (shared_goals < 35) return "🎯 Misaligned goals are the #1 long-term relationship dissolver. A 'goals date night' conversation could be transformative.";
      if (commitment > 80 && communication < 40) return "⚠️ High commitment with low communication creates silent suffering. Vulnerability is the bridge between people.";
      if (conflict_res < 35) return "🌊 Poor conflict resolution lets small issues become walls. The Gottman Method's 5:1 positive ratio is proven to transform this.";
      return "💫 Healthy relationship indicators. Deepening emotional vulnerability and shared vision will strengthen this bond exponentially.";
    },
    calcOutcome: (vals) => {
      const { communication, commitment, shared_goals, personal_space, conflict_res, growth } = vals;
      return {
        Love:        Math.round((commitment * 0.35 + communication * 0.3 + growth * 0.35)),
        Trust:       Math.round((communication * 0.35 + conflict_res * 0.3 + commitment * 0.35)),
        Growth:      Math.round((growth * 0.4 + shared_goals * 0.3 + personal_space * 0.3)),
        Stability:   Math.round((conflict_res * 0.35 + shared_goals * 0.35 + commitment * 0.3)),
        Passion:     Math.round((personal_space * 0.3 + communication * 0.3 + commitment * 0.4)),
        Fulfillment: Math.round((shared_goals * 0.3 + growth * 0.3 + communication * 0.2 + conflict_res * 0.2)),
      };
    },
    projFn: (vals, years) => {
      const { communication, commitment, conflict_res } = vals;
      const strength = (communication + commitment + conflict_res) / 3;
      return Array.from({ length: years }, (_, i) => ({
        year: `Yr ${i+1}`,
        current: Math.round(strength * (1 + i * 0.005)),
        optimal: Math.round(Math.min(100, strength * (1 + i * 0.02))),
        risky:   Math.round(Math.max(10, strength * (1 - i * 0.015) + (Math.random()-0.5)*8)),
      }));
    },
    treeNodes: [
      { id: 'root',  label: 'Current\nRelationship', x: 0.5,  y: 0.08, color: '#F43F5E', type: 'root' },
      { id: 'comm',  label: 'Deep\nCommunication',   x: 0.25, y: 0.3,  color: '#5B21B6', type: 'primary' },
      { id: 'grow',  label: 'Mutual\nGrowth',         x: 0.75, y: 0.3,  color: '#10B981', type: 'alternate' },
      { id: 'dist',  label: 'Growing\nApart',         x: 0.5,  y: 0.3,  color: '#EF4444', type: 'risky' },
      { id: 'bond',  label: 'Deep\nBond',             x: 0.15, y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'trust', label: 'Unbreakable\nTrust',     x: 0.35, y: 0.55, color: '#10B981', type: 'optimal' },
      { id: 'partner',label:'Power\nPartnership',     x: 0.65, y: 0.55, color: '#7C3AED', type: 'primary' },
      { id: 'sep',   label: 'Separation\nPath',       x: 0.85, y: 0.55, color: '#EF4444', type: 'risky' },
      { id: 'life',  label: 'Life\nPartner',          x: 0.25, y: 0.78, color: '#10B981', type: 'optimal' },
      { id: 'legacy2',label:'Family\nLegacy',         x: 0.5,  y: 0.78, color: '#F43F5E', type: 'primary' },
      { id: 'new',   label: 'New\nBeginning',         x: 0.75, y: 0.78, color: '#06B6D4', type: 'alternate' },
    ],
    treeEdges: [
      ['root','comm'],['root','grow'],['root','dist'],
      ['comm','bond'],['comm','trust'],
      ['grow','partner'],['dist','sep'],
      ['bond','life'],['trust','life'],['trust','legacy2'],
      ['partner','legacy2'],['sep','new'],['life','legacy2']
    ],
  },
};

// ===================== STATE =====================
let state = {
  scenario: 'career',
  sliderValues: {},
  savedScenarios: [],
  activeChart: 'radar',
  projectionYears: 5,
  treeOffset: { x: 0, y: 0 },
  treeDragging: false,
  treeMouseStart: null,
  hoveredNode: null,
  selectedNode: null,
  animFrame: null,
};

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  initScenario('career');
  bindEvents();
  renderCompareView();
  renderTimelineView();
});

function initScenario(scenarioKey) {
  state.scenario = scenarioKey;
  const sc = SCENARIOS[scenarioKey];
  state.sliderValues = {};
  sc.sliders.forEach(s => { state.sliderValues[s.id] = s.default; });
  state.treeOffset = { x: 0, y: 0 };
  state.selectedNode = null;
  renderSliders();
  updateAll();
}

// ===================== EVENTS =====================
function bindEvents() {
  // Nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      document.getElementById('view-' + btn.dataset.view).classList.add('active');
      if (btn.dataset.view === 'compare') renderCompareView();
      if (btn.dataset.view === 'timeline') renderTimelineView();
    });
  });

  // Scenario Tags
  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      initScenario(tag.dataset.scenario);
    });
  });

  // Reset
  document.getElementById('reset-btn').addEventListener('click', () => {
    const sc = SCENARIOS[state.scenario];
    sc.sliders.forEach(s => {
      state.sliderValues[s.id] = s.default;
      const inp = document.getElementById('slider-' + s.id);
      if (inp) inp.value = s.default;
    });
    updateAll();
  });

  // Simulate
  document.getElementById('simulate-btn').addEventListener('click', simulateWithAnimation);

  // Save Scenario
  document.getElementById('save-scenario-btn').addEventListener('click', saveCurrentScenario);

  // Chart Tabs
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeChart = tab.dataset.chart;
      drawOutcomeChart();
    });
  });

  // Projection Year Buttons
  document.querySelectorAll('.proj-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.proj-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.projectionYears = parseInt(btn.dataset.years);
      drawProjectionChart();
    });
  });

  // Modal close
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  // Add Compare
  document.getElementById('add-compare-btn').addEventListener('click', addCurrentToCompare);

  // Tree interactions (canvas)
  const canvas = document.getElementById('tree-canvas');
  canvas.addEventListener('mousedown', onTreeMouseDown);
  canvas.addEventListener('mousemove', onTreeMouseMove);
  canvas.addEventListener('mouseup', onTreeMouseUp);
  canvas.addEventListener('mouseleave', onTreeMouseUp);
  canvas.addEventListener('click', onTreeClick);

  // Window resize
  window.addEventListener('resize', debounce(() => updateAll(), 200));
}

// ===================== SLIDERS =====================
function renderSliders() {
  const container = document.getElementById('sliders-container');
  const sc = SCENARIOS[state.scenario];
  container.innerHTML = '';

  sc.sliders.forEach((slider, idx) => {
    const val = state.sliderValues[slider.id];
    const group = document.createElement('div');
    group.className = 'slider-group';
    group.style.animationDelay = `${idx * 60}ms`;

    const colorVal = getSliderColor(val, slider.color);

    group.innerHTML = `
      <div class="slider-label">
        <span class="slider-name">${slider.name}</span>
        <span class="slider-value" id="val-${slider.id}" style="color:${slider.color}">${val}</span>
      </div>
      <div class="slider-track" id="track-${slider.id}">
        <div class="slider-fill" id="fill-${slider.id}" style="width:${val}%;background:linear-gradient(90deg,${slider.color}99,${slider.color})"></div>
        <input type="range" id="slider-${slider.id}" min="${slider.min}" max="${slider.max}" value="${val}" data-id="${slider.id}" data-color="${slider.color}" />
      </div>
      <div class="slider-desc">${slider.desc}</div>
    `;

    container.appendChild(group);

    // Bind input event
    const input = group.querySelector('input[type=range]');
    input.addEventListener('input', (e) => {
      const id = e.target.dataset.id;
      const newVal = parseInt(e.target.value);
      state.sliderValues[id] = newVal;
      const valEl = document.getElementById('val-' + id);
      if (valEl) valEl.textContent = newVal;
      const fillEl = document.getElementById('fill-' + id);
      if (fillEl) fillEl.style.width = newVal + '%';
      updateAll(true); // partial update on drag
    });
  });
}

function getSliderColor(val, baseColor) {
  if (val > 75) return '#10B981';
  if (val > 50) return baseColor;
  if (val > 25) return '#F59E0B';
  return '#EF4444';
}

// ===================== UPDATE ALL =====================
function updateAll(partial = false) {
  updateInsight();
  drawOutcomeChart();
  updateOutcomeScores();
  updateVerdict();
  if (!partial) {
    drawProjectionChart();
  }
  drawTreeCanvas();
}

// ===================== AI INSIGHT =====================
function updateInsight() {
  const sc = SCENARIOS[state.scenario];
  const insight = sc.insightFn(state.sliderValues);
  const el = document.getElementById('insight-text');
  if (el) {
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = insight;
      el.style.opacity = '1';
      el.style.transition = 'opacity 0.4s ease';
    }, 100);
  }
}

// ===================== OUTCOME CHART =====================
let outcomeChartAnim = null;
let outcomeChartProgress = 0;

function drawOutcomeChart() {
  const canvas = document.getElementById('outcome-chart');
  const sc = SCENARIOS[state.scenario];
  const outcomes = sc.calcOutcome(state.sliderValues);
  const labels = Object.keys(outcomes);
  const values = Object.values(outcomes);

  const container = canvas.parentElement;
  const size = Math.min(container.clientWidth, container.clientHeight, 240);
  canvas.width = size;
  canvas.height = size;

  if (outcomeChartAnim) cancelAnimationFrame(outcomeChartAnim);
  outcomeChartProgress = 0;

  function animate() {
    outcomeChartProgress = Math.min(1, outcomeChartProgress + 0.04);
    if (state.activeChart === 'radar') {
      drawRadarChart(canvas, labels, values, outcomeChartProgress);
    } else {
      drawBarChart(canvas, labels, values, outcomeChartProgress);
    }
    if (outcomeChartProgress < 1) {
      outcomeChartAnim = requestAnimationFrame(animate);
    }
  }
  animate();
}

function drawRadarChart(canvas, labels, values, progress) {
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = Math.min(cx, cy) * 0.72;
  const n = labels.length;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Grid
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
      const rr = (r * ring) / 4;
      const x = cx + rr * Math.cos(angle);
      const y = cy + rr * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(255,255,255,0.08)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Spokes
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Data polygon
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const rr = (values[i] / 100) * r * progress;
    const x = cx + rr * Math.cos(angle);
    const y = cy + rr * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  grad.addColorStop(0, 'rgba(124,58,237,0.5)');
  grad.addColorStop(1, 'rgba(6,182,212,0.15)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#A78BFA';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Data points
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const rr = (values[i] / 100) * r * progress;
    const x = cx + rr * Math.cos(angle);
    const y = cy + rr * Math.sin(angle);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#E0D7FF';
    ctx.fill();
    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Labels
  ctx.font = `600 ${canvas.width < 180 ? 9 : 10}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const lr = r * 1.18;
    const x = cx + lr * Math.cos(angle);
    const y = cy + lr * Math.sin(angle);
    ctx.fillStyle = '#A09CBF';
    ctx.fillText(labels[i], x, y);
  }
}

function drawBarChart(canvas, labels, values, progress) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const pad = 24;
  const chartW = canvas.width - pad * 2;
  const chartH = canvas.height - pad * 2;
  const barH = (chartH / labels.length) * 0.65;
  const gap = (chartH / labels.length) * 0.35;

  const COLORS = ['#7C3AED','#06B6D4','#10B981','#F59E0B','#EF4444','#A78BFA'];

  labels.forEach((label, i) => {
    const y = pad + i * (barH + gap);
    const barW = (values[i] / 100) * chartW * progress;

    // Background track
    ctx.beginPath();
    ctx.roundRect(pad, y, chartW, barH, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();

    // Bar
    if (barW > 0) {
      const barGrad = ctx.createLinearGradient(pad, 0, pad + chartW, 0);
      barGrad.addColorStop(0, COLORS[i % COLORS.length] + 'cc');
      barGrad.addColorStop(1, COLORS[i % COLORS.length]);
      ctx.beginPath();
      ctx.roundRect(pad, y, barW, barH, 4);
      ctx.fillStyle = barGrad;
      ctx.fill();
    }

    // Label
    ctx.fillStyle = '#A09CBF';
    ctx.font = `500 9px Inter, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, pad + 6, y + barH / 2);

    // Value
    ctx.fillStyle = '#E0D7FF';
    ctx.font = `700 9px Inter, sans-serif`;
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(values[i] * progress), pad + chartW - 2, y + barH / 2);
  });
}

// ===================== OUTCOME SCORES =====================
function updateOutcomeScores() {
  const sc = SCENARIOS[state.scenario];
  const outcomes = sc.calcOutcome(state.sliderValues);
  const container = document.getElementById('outcome-scores');
  if (!container) return;

  const COLORS = ['#7C3AED','#06B6D4','#10B981','#F59E0B','#EF4444','#A78BFA'];

  container.innerHTML = Object.entries(outcomes).map(([key, val], i) => `
    <div class="score-item">
      <div class="score-label">${key}</div>
      <div class="score-bar-wrap">
        <div class="score-bar-fill" style="width:${val}%;background:${COLORS[i%COLORS.length]}"></div>
      </div>
      <span class="score-val" style="color:${COLORS[i%COLORS.length]}">${val}</span>
    </div>
  `).join('');
}

// ===================== VERDICT =====================
function updateVerdict() {
  const sc = SCENARIOS[state.scenario];
  const outcomes = sc.calcOutcome(state.sliderValues);
  const avg = Math.round(Object.values(outcomes).reduce((a,b) => a+b, 0) / Object.values(outcomes).length);

  const el = document.getElementById('outcome-verdict');
  if (!el) return;

  let color, bg, icon, text;
  if (avg >= 72) {
    color = '#10B981'; bg = 'rgba(16,185,129,0.1)'; icon = '🌟';
    text = `Exceptional path — Overall score ${avg}/100. You\'re on track for a highly fulfilling outcome.`;
  } else if (avg >= 50) {
    color = '#F59E0B'; bg = 'rgba(245,158,11,0.1)'; icon = '⚡';
    text = `Strong trajectory — Score ${avg}/100. A few strategic tweaks could push this into exceptional territory.`;
  } else {
    color = '#EF4444'; bg = 'rgba(239,68,68,0.1)'; icon = '⚠️';
    text = `Needs attention — Score ${avg}/100. Significant improvements in key areas will reshape this outcome.`;
  }

  el.style.background = bg;
  el.style.border = `1px solid ${color}40`;
  el.style.color = color;
  el.innerHTML = `${icon} ${text}`;
}

// ===================== PROJECTION CHART =====================
let projAnim = null;
let projProgress = 0;

function drawProjectionChart() {
  const canvas = document.getElementById('projection-chart');
  if (!canvas) return;
  const container = canvas.parentElement;
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight || 200;

  const sc = SCENARIOS[state.scenario];
  const data = sc.projFn(state.sliderValues, state.projectionYears);

  if (projAnim) cancelAnimationFrame(projAnim);
  projProgress = 0;

  function animate() {
    projProgress = Math.min(1, projProgress + 0.025);
    renderProjection(canvas, data, projProgress);
    if (projProgress < 1) projAnim = requestAnimationFrame(animate);
  }
  animate();
}

function renderProjection(canvas, data, progress) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const pad = { top: 16, right: 24, bottom: 32, left: 60 };
  const w = canvas.width - pad.left - pad.right;
  const h = canvas.height - pad.top - pad.bottom;

  const allVals = data.flatMap(d => [d.current, d.optimal, d.risky]);
  const maxVal = Math.max(...allVals) * 1.1;
  const minVal = Math.min(...allVals) * 0.9;

  const toX = (i) => pad.left + (i / (data.length - 1)) * w;
  const toY = (v) => pad.top + (1 - (v - minVal) / (maxVal - minVal)) * h;

  const drawCount = Math.ceil(data.length * progress);

  // Grid lines
  for (let g = 0; g <= 4; g++) {
    const gy = pad.top + (g / 4) * h;
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(pad.left + w, gy);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();
    const val = Math.round(maxVal - (g / 4) * (maxVal - minVal));
    ctx.fillStyle = '#5A5578';
    ctx.font = '10px Inter';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(formatK(val), pad.left - 8, gy);
  }

  // X labels
  ctx.fillStyle = '#5A5578';
  ctx.font = '10px Inter';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  data.forEach((d, i) => {
    if (i < drawCount) {
      ctx.fillText(d.year, toX(i), pad.top + h + 6);
    }
  });

  const lines = [
    { key: 'risky',   color: '#F59E0B', label: 'High Risk',       dash: [5,3] },
    { key: 'current', color: '#7C3AED', label: 'Your Path',       dash: [] },
    { key: 'optimal', color: '#10B981', label: 'Optimal Path',    dash: [] },
  ];

  lines.forEach(line => {
    if (drawCount < 2) return;
    ctx.beginPath();
    ctx.setLineDash(line.dash);
    for (let i = 0; i < drawCount; i++) {
      const x = toX(i);
      const y = toY(data[i][line.key]);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = line.color;
    ctx.lineWidth = line.key === 'current' ? 2.5 : 1.8;
    ctx.stroke();
    ctx.setLineDash([]);

    // Fill under optimal
    if (line.key === 'optimal') {
      ctx.beginPath();
      for (let i = 0; i < drawCount; i++) {
        const x = toX(i);
        const y = toY(data[i][line.key]);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineTo(toX(drawCount-1), pad.top + h);
      ctx.lineTo(toX(0), pad.top + h);
      ctx.closePath();
      const fillGrad = ctx.createLinearGradient(0, pad.top, 0, pad.top + h);
      fillGrad.addColorStop(0, 'rgba(16,185,129,0.15)');
      fillGrad.addColorStop(1, 'rgba(16,185,129,0)');
      ctx.fillStyle = fillGrad;
      ctx.fill();
    }

    // Dot at end
    if (drawCount >= 1) {
      const lastI = drawCount - 1;
      ctx.beginPath();
      ctx.arc(toX(lastI), toY(data[lastI][line.key]), 4, 0, Math.PI * 2);
      ctx.fillStyle = line.color;
      ctx.fill();
    }
  });

  // Legend
  const legendX = pad.left + w - 160;
  const legendY = pad.top + 8;
  lines.forEach((line, i) => {
    ctx.beginPath();
    ctx.setLineDash(line.dash);
    ctx.moveTo(legendX + i * 55, legendY);
    ctx.lineTo(legendX + i * 55 + 20, legendY);
    ctx.strokeStyle = line.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = line.color;
    ctx.font = '9px Inter';
    ctx.textAlign = 'left';
    ctx.fillText(line.label, legendX + i * 55 + 22, legendY + 1);
  });
}

function formatK(n) {
  if (n >= 1000000) return (n/1000000).toFixed(1)+'M';
  if (n >= 1000) return (n/1000).toFixed(0)+'K';
  return n;
}

// ===================== DECISION TREE CANVAS =====================
function drawTreeCanvas() {
  const canvas = document.getElementById('tree-canvas');
  const container = document.getElementById('tree-container');
  if (!canvas || !container) return;

  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight || 320;
  const ctx = canvas.getContext('2d');

  const sc = SCENARIOS[state.scenario];
  const nodes = sc.treeNodes;
  const edges = sc.treeEdges;

  const W = canvas.width;
  const H = canvas.height;
  const pad = 24;

  ctx.clearRect(0, 0, W, H);

  // Apply pan offset
  ctx.save();
  ctx.translate(state.treeOffset.x, state.treeOffset.y);

  // Draw edges
  edges.forEach(([fromId, toId]) => {
    const from = nodes.find(n => n.id === fromId);
    const to = nodes.find(n => n.id === toId);
    if (!from || !to) return;

    const fx = pad + from.x * (W - pad*2);
    const fy = pad + from.y * (H - pad*2);
    const tx = pad + to.x * (W - pad*2);
    const ty = pad + to.y * (H - pad*2);

    // Bezier curve
    const cp1x = fx;
    const cp1y = fy + (ty - fy) * 0.5;
    const cp2x = tx;
    const cp2y = ty - (ty - fy) * 0.5;

    const isSelected = state.selectedNode && (state.selectedNode === fromId || state.selectedNode === toId);
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, tx, ty);
    ctx.strokeStyle = isSelected ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.12)';
    ctx.lineWidth = isSelected ? 2 : 1;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  // Draw nodes
  nodes.forEach(node => {
    const nx = pad + node.x * (W - pad*2);
    const ny = pad + node.y * (H - pad*2);
    const r = node.type === 'root' ? 32 : 24;
    const isHovered = state.hoveredNode === node.id;
    const isSelected = state.selectedNode === node.id;

    // Glow
    if (isHovered || isSelected) {
      ctx.beginPath();
      ctx.arc(nx, ny, r + 8, 0, Math.PI * 2);
      const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, r + 8);
      glow.addColorStop(0, node.color + '40');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fill();
    }

    // Node circle
    ctx.beginPath();
    ctx.arc(nx, ny, r, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, r);
    grad.addColorStop(0, node.color + (isSelected ? 'ff' : 'cc'));
    grad.addColorStop(1, node.color + '44');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(nx, ny, r, 0, Math.PI * 2);
    ctx.strokeStyle = isSelected ? 'white' : node.color;
    ctx.lineWidth = isSelected ? 2.5 : 1.5;
    ctx.stroke();

    // Label
    const lines = node.label.split('\n');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'white';
    ctx.font = `600 ${node.type === 'root' ? 10 : 8}px Inter, sans-serif`;
    const lineH = 12;
    lines.forEach((line, li) => {
      ctx.fillText(line, nx, ny + (li - (lines.length-1)/2) * lineH);
    });
  });

  ctx.restore();
}

function getHoveredNode(e) {
  const canvas = document.getElementById('tree-canvas');
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left - state.treeOffset.x;
  const my = e.clientY - rect.top - state.treeOffset.y;

  const sc = SCENARIOS[state.scenario];
  const W = canvas.width;
  const H = canvas.height;
  const pad = 24;

  for (const node of sc.treeNodes) {
    const nx = pad + node.x * (W - pad*2);
    const ny = pad + node.y * (H - pad*2);
    const r = node.type === 'root' ? 32 : 24;
    const dist = Math.sqrt((mx-nx)**2 + (my-ny)**2);
    if (dist <= r) return node;
  }
  return null;
}

function onTreeMouseDown(e) {
  if (getHoveredNode(e)) return;
  state.treeDragging = true;
  state.treeMouseStart = { x: e.clientX - state.treeOffset.x, y: e.clientY - state.treeOffset.y };
}

function onTreeMouseMove(e) {
  if (state.treeDragging) {
    state.treeOffset.x = e.clientX - state.treeMouseStart.x;
    state.treeOffset.y = e.clientY - state.treeMouseStart.y;
    drawTreeCanvas();
    return;
  }
  const node = getHoveredNode(e);
  const prevHovered = state.hoveredNode;
  state.hoveredNode = node ? node.id : null;
  if (state.hoveredNode !== prevHovered) {
    document.getElementById('tree-container').style.cursor = node ? 'pointer' : 'grab';
    drawTreeCanvas();
  }

  // Tooltip
  const tooltip = document.getElementById('tooltip');
  if (node) {
    const tooltips = {
      root: 'Your starting point. All paths begin here.',
      primary: 'Primary decision branch — moderate risk, steady growth.',
      alternate: 'Alternative path — often overlooked but rewarding.',
      optimal: '✅ Optimal outcome — highest probability of success.',
      risky: '⚠️ High-risk, high-reward path — requires bold action.',
    };
    tooltip.textContent = tooltips[node.type] || node.label.replace('\n', ' ');
    tooltip.style.display = 'block';
    tooltip.style.left = (e.clientX + 12) + 'px';
    tooltip.style.top = (e.clientY - 10) + 'px';
  } else {
    tooltip.style.display = 'none';
  }
}

function onTreeMouseUp() {
  state.treeDragging = false;
  state.treeMouseStart = null;
}

function onTreeClick(e) {
  const node = getHoveredNode(e);
  if (node) {
    state.selectedNode = state.selectedNode === node.id ? null : node.id;
    drawTreeCanvas();
    if (node) showNodeModal(node);
  }
}

function showNodeModal(node) {
  const sc = SCENARIOS[state.scenario];
  const typeDesc = {
    root: 'This is your current position. The decisions you make from here define your trajectory.',
    primary: 'A primary decision branch with predictable, steady outcomes. Lower risk but also lower ceiling.',
    alternate: 'An alternative path that many people overlook. Often requires creativity and adaptability.',
    optimal: 'The optimal outcome node — most likely to lead to fulfillment given your current parameters.',
    risky: 'A high-risk decision point. The variance is wide — could lead to extraordinary success or valuable failure.',
  };

  document.getElementById('modal-content').innerHTML = `
    <div style="text-align:center;margin-bottom:20px;">
      <div style="width:60px;height:60px;border-radius:50%;background:${node.color}33;border:2px solid ${node.color};margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;">
        ${{ root:'🌱', primary:'📌', alternate:'🔀', optimal:'⭐', risky:'⚡' }[node.type] || '●'}
      </div>
      <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.2rem;font-weight:700;color:${node.color};margin-bottom:4px;">${node.label.replace('\n',' ')}</h3>
      <span style="font-size:0.75rem;color:#5A5578;text-transform:uppercase;letter-spacing:0.08em;">${node.type} node</span>
    </div>
    <p style="font-size:0.875rem;color:#A09CBF;line-height:1.6;margin-bottom:16px;">${typeDesc[node.type]}</p>
    <div style="padding:12px;border-radius:10px;background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.2);font-size:0.8rem;color:#C4B5FD;line-height:1.5;">
      💡 <strong>Scenario Tip:</strong> In the ${sc.label} scenario, reaching this node requires consistent effort across your key parameters.
      Your current average score is ${Math.round(Object.values(state.sliderValues).reduce((a,b)=>a+b,0)/Object.values(state.sliderValues).length)}/100.
    </div>
  `;
  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// ===================== SIMULATE ANIMATION =====================
function simulateWithAnimation() {
  const btn = document.getElementById('simulate-btn');
  btn.innerHTML = '<span>Simulating...</span> ⚡';
  btn.disabled = true;

  const cards = document.querySelectorAll('.glass-card');
  cards.forEach(c => c.classList.add('simulating'));

  setTimeout(() => {
    cards.forEach(c => c.classList.remove('simulating'));
    btn.innerHTML = '<span>Simulate Future</span> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.disabled = false;
    drawProjectionChart();
    drawOutcomeChart();
    updateOutcomeScores();
    updateVerdict();
    updateInsight();
  }, 1800);
}

// ===================== SAVE / COMPARE =====================
const COMPARE_COLORS = ['#7C3AED','#06B6D4','#10B981','#F59E0B','#F43F5E','#A78BFA'];

function saveCurrentScenario() {
  const sc = SCENARIOS[state.scenario];
  const outcomes = sc.calcOutcome(state.sliderValues);
  const avg = Math.round(Object.values(outcomes).reduce((a,b)=>a+b,0)/6);

  const saved = {
    id: Date.now(),
    name: `${sc.label} #${state.savedScenarios.length + 1}`,
    scenario: state.scenario,
    icon: sc.icon,
    color: COMPARE_COLORS[state.savedScenarios.length % COMPARE_COLORS.length],
    sliderValues: { ...state.sliderValues },
    outcomes,
    score: avg,
  };
  state.savedScenarios.push(saved);

  // Flash confirm
  const btn = document.getElementById('save-scenario-btn');
  btn.textContent = '✓ Saved!';
  btn.style.color = '#10B981';
  setTimeout(() => { btn.textContent = 'Save Scenario'; btn.style.color = ''; }, 1500);
}

function addCurrentToCompare() {
  saveCurrentScenario();
  renderCompareView();
  drawCompareChart();
}

function renderCompareView() {
  const grid = document.getElementById('compare-grid');
  if (!grid) return;

  if (state.savedScenarios.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#5A5578;">
        <div style="font-size:3rem;margin-bottom:12px;">📊</div>
        <div style="font-size:1rem;font-weight:600;margin-bottom:8px;color:#A09CBF;">No scenarios saved yet</div>
        <div style="font-size:0.85rem;">Go to the Simulator, adjust parameters, and click <strong>"Save Scenario"</strong> to compare paths.</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = state.savedScenarios.map((s, i) => `
    <div class="compare-card" style="border-top:3px solid ${s.color}" id="cc-${s.id}">
      <button class="c-remove" data-id="${s.id}">✕</button>
      <div class="c-name">${s.icon} ${s.name}</div>
      <div class="c-scenario">${SCENARIOS[s.scenario]?.label || s.scenario} Scenario</div>
      <div class="c-score" style="color:${s.color}">${s.score}</div>
      <div class="c-label">Overall Score</div>
    </div>
  `).join('');

  document.querySelectorAll('.c-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      state.savedScenarios = state.savedScenarios.filter(s => s.id !== id);
      renderCompareView();
      drawCompareChart();
    });
  });

  drawCompareChart();
}

function drawCompareChart() {
  const canvas = document.getElementById('compare-chart');
  if (!canvas || state.savedScenarios.length === 0) return;

  const container = canvas.parentElement;
  canvas.width = container.clientWidth - 48;
  canvas.height = 300;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.savedScenarios.length === 0) return;

  const sc = SCENARIOS[state.savedScenarios[0].scenario];
  const labels = Object.keys(state.savedScenarios[0].outcomes);
  const n = labels.length;
  const nScenarios = state.savedScenarios.length;

  const pad = { top: 20, right: 20, bottom: 36, left: 40 };
  const w = canvas.width - pad.left - pad.right;
  const h = canvas.height - pad.top - pad.bottom;

  const groupW = w / n;
  const barW = Math.min(groupW * 0.8 / nScenarios, 30);
  const gap = (groupW - barW * nScenarios) / (nScenarios + 1);

  // Grid
  for (let g = 0; g <= 5; g++) {
    const gy = pad.top + (1 - g/5) * h;
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(pad.left + w, gy);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#5A5578';
    ctx.font = '10px Inter';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(g*20, pad.left - 6, gy);
  }

  // Bars
  labels.forEach((label, li) => {
    const groupX = pad.left + li * groupW;

    state.savedScenarios.forEach((scenario, si) => {
      const barX = groupX + gap + si * (barW + gap * 0.3);
      const val = scenario.outcomes[label] || 0;
      const barH = (val / 100) * h;
      const barY = pad.top + h - barH;

      const grad = ctx.createLinearGradient(0, barY, 0, barY + barH);
      grad.addColorStop(0, scenario.color);
      grad.addColorStop(1, scenario.color + '66');
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, barH, [4, 4, 0, 0]);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    // X label
    ctx.fillStyle = '#5A5578';
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, groupX + groupW/2, pad.top + h + 6);
  });

  // Legend
  state.savedScenarios.forEach((s, i) => {
    const lx = pad.left + i * 100;
    const ly = 4;
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, ly, 12, 8);
    ctx.fillStyle = '#A09CBF';
    ctx.font = '10px Inter';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.name, lx + 16, ly + 4);
  });
}

// ===================== TIMELINE VIEW =====================
const TIMELINE_EVENTS = {
  career: [
    { year: 'Year 1-2', title: 'Foundation Building', desc: 'Establishing core skills, building initial network, navigating entry-level challenges.', impact: 'neutral', color: '#7C3AED' },
    { year: 'Year 3-5', title: 'First Major Breakthrough', desc: 'Significant skill upgrade or key promotion. Network begins paying dividends.', impact: 'positive', color: '#10B981' },
    { year: 'Year 6-8', title: 'Leadership Emergence', desc: 'Taking on greater responsibility. First real leadership experience shaping team direction.', impact: 'positive', color: '#06B6D4' },
    { year: 'Year 9-12', title: 'Strategic Pivot or Acceleration', desc: 'Either a career pivot into higher-growth area or major acceleration in current path.', impact: 'positive', color: '#A78BFA' },
    { year: 'Year 13-15', title: 'Peak Performance Zone', desc: 'Recognized expertise, optimal earning potential, maximum professional influence.', impact: 'positive', color: '#F59E0B' },
    { year: 'Year 16+', title: 'Legacy Creation', desc: 'Focus shifts from climbing to building — mentoring, impact, and lasting contribution.', impact: 'positive', color: '#10B981' },
  ],
  finance: [
    { year: 'Year 1-3', title: 'Emergency Fund & Debt Elimination', desc: 'Building financial foundation: emergency fund, eliminating high-interest debt.', impact: 'neutral', color: '#10B981' },
    { year: 'Year 4-7', title: 'Investment Portfolio Growth', desc: 'Compounding begins working. First $100K often the hardest; momentum builds.', impact: 'positive', color: '#06B6D4' },
    { year: 'Year 8-12', title: 'Passive Income Streams Activate', desc: 'Dividends, rental income, or business revenue start replacing active income.', impact: 'positive', color: '#7C3AED' },
    { year: 'Year 13-18', title: 'F.I.R.E. Threshold Approached', desc: 'Portfolio reaches 25x annual expenses. Financial independence becomes a real option.', impact: 'positive', color: '#F59E0B' },
    { year: 'Year 19+', title: 'Generational Wealth Zone', desc: 'Assets work harder than you ever did. Focus turns to preservation, growth, and legacy.', impact: 'positive', color: '#10B981' },
  ],
  health: [
    { year: 'Year 1-2', title: 'Habit Formation Phase', desc: 'Building consistent routines for sleep, nutrition, and exercise. The hardest but most important phase.', impact: 'neutral', color: '#EF4444' },
    { year: 'Year 3-5', title: 'First Transformative Results', desc: 'Body composition changes, energy levels stabilize, mental clarity improves noticeably.', impact: 'positive', color: '#10B981' },
    { year: 'Year 6-10', title: 'Health Optimization Phase', desc: 'Fine-tuning routines, biological age starts diverging positively from chronological age.', impact: 'positive', color: '#06B6D4' },
    { year: 'Year 10-20', title: 'Long-Term Compounding', desc: 'Disease risk drops dramatically. Cognitive performance maintained. Vitality at its peak.', impact: 'positive', color: '#7C3AED' },
    { year: 'Year 20+', title: 'Longevity Dividend', desc: 'Health investment pays its ultimate return: extra healthy, vibrant, and fulfilling decades of life.', impact: 'positive', color: '#10B981' },
  ],
  education: [
    { year: 'Year 1-3', title: 'Knowledge Foundation', desc: 'Core concepts, fundamentals, and mental models being built. Progress feels slow but compounds later.', impact: 'neutral', color: '#06B6D4' },
    { year: 'Year 4-6', title: 'Skill Specialization', desc: 'Deep expertise developing in key areas. Beginning to solve problems others can\'t.', impact: 'positive', color: '#10B981' },
    { year: 'Year 7-10', title: 'Expert Recognition', desc: 'Recognized as go-to person in domain. Speaking, writing, consulting opportunities emerge.', impact: 'positive', color: '#7C3AED' },
    { year: 'Year 10+', title: 'Thought Leadership', desc: 'Contributing original ideas to your field. Mentoring the next generation. Legacy through knowledge.', impact: 'positive', color: '#A78BFA' },
  ],
  relationship: [
    { year: 'Year 1-2', title: 'Foundation & Discovery', desc: 'Learning each other\'s rhythms, communication styles, and core values. Critical compatibility assessment.', impact: 'neutral', color: '#F43F5E' },
    { year: 'Year 3-5', title: 'Deepening & Challenges', desc: 'First major challenges reveal true compatibility. Conflict resolution skills tested and built.', impact: 'neutral', color: '#F59E0B' },
    { year: 'Year 6-10', title: 'Established Partnership', desc: 'Trust solidified. Supporting each other through major life events. Shared identity forming.', impact: 'positive', color: '#10B981' },
    { year: 'Year 10-20', title: 'Legacy & Growth', desc: 'Partnership becomes a platform for greater impact together than either could achieve alone.', impact: 'positive', color: '#7C3AED' },
    { year: 'Year 20+', title: 'Enduring Bond', desc: 'The compounding return on years of investment: a relationship that is unbreakably strong and deeply fulfilling.', impact: 'positive', color: '#10B981' },
  ],
};

function renderTimelineView() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  const events = TIMELINE_EVENTS[state.scenario] || TIMELINE_EVENTS.career;

  container.innerHTML = events.map((ev, i) => `
    <div class="timeline-event" style="animation-delay:${i*80}ms">
      <div class="tl-card glass-card" style="border-left:3px solid ${ev.color}">
        <div class="tl-year">${ev.year}</div>
        <div class="tl-title">${ev.title}</div>
        <div class="tl-desc">${ev.desc}</div>
        <span class="tl-impact ${ev.impact}">${ev.impact === 'positive' ? '📈 Positive Impact' : ev.impact === 'negative' ? '📉 Negative Impact' : '➡️ Neutral Phase'}</span>
      </div>
      <div class="tl-dot" style="background:${ev.color};box-shadow:0 0 0 3px var(--bg-dark),0 0 20px ${ev.color}"></div>
      <div style="flex:1"></div>
    </div>
  `).join('');
}

// ===================== UTILS =====================
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

// CanvasRenderingContext2D.roundRect polyfill
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
    if (typeof r === 'number') r = [r,r,r,r];
    this.beginPath();
    this.moveTo(x + r[0], y);
    this.arcTo(x+w, y, x+w, y+h, r[1]);
    this.arcTo(x+w, y+h, x, y+h, r[2]);
    this.arcTo(x, y+h, x, y, r[3]);
    this.arcTo(x, y, x+w, y, r[0]);
    this.closePath();
    return this;
  };
}
