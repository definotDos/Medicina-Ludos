/*
 * The playable cases, keyed by the scenario id in scenarios.js.
 *
 * Every case has four steps, in the order of STAGES. Each step sets:
 *   says     what the patient says
 *   mood     face: calm | dizzy | unwell
 *   pose     bed: raised | flat       mask: true shows the oxygen mask
 *   vitals   readings on the bedside monitor, written as vitals(heart rate, SpO2, systolic, diastolic)
 *   options  three responses: one right, one close, one wrong
 *
 * Each response sets:
 *   grade    right | close | wrong
 *   why      the explanation on the feedback screen
 *   after    how the patient changes: note, vitals, and optionally says, mood, pose, mask,
 *            recoveredNote (replaces note when an earlier response made the patient worse),
 *            and status (stable | improving | worsening | critical). GRADE_STATUS has the defaults.
 *
 * Patient colors are used by components/simulation/roomArt.js.
 *
 * TODO: placeholder clinical content. Have a validator approve it before students use it.
 */
export const STAGES = ['Assess', 'Gather cues', 'Respond', 'Reassess'];

export const GRADE_STATUS = { right: 'stable', close: 'worsening', wrong: 'critical' };

const vitals = (hr, spo2, sys, dia) => ({ hr, spo2, sys, dia });

const simulationCases = {
  'medication-safety': {
    number: '014',
    domain: 'Pharmacology',
    title: 'Dizziness after medication',
    brief: 'Dos is resting on the ward and has just pressed the call bell.',
    bed: '02',
    patient: { name: 'Dos', age: 22, status: 'Inpatient', colors: { h: '#16283f', l: '#2b4a6b', s: '#f3c39d', d: '#d99673', g: '#20a596', G: '#15776f' } },
    steps: [
      {
        says: 'I feel a little dizzy after my medication.',
        mood: 'dizzy', pose: 'raised', vitals: vitals(82, 98, 120, 80),
        question: 'What should you do first?',
        options: [
          {
            text: 'Assess the dizziness and review current vitals.', grade: 'right',
            why: 'Assessing Dos at the bedside pairs what he reports with what the monitor shows. That gives you a baseline before you investigate the medication.',
            after: { vitals: vitals(82, 98, 120, 80), note: 'Dos is alert and still dizzy. His vital signs are unchanged, so continue gathering cues rather than assuming the symptom has resolved.', recoveredNote: 'With you at the bedside, Dos’s readings return to where they started. He is alert but still dizzy, so continue gathering cues.' },
          },
          {
            text: 'Recheck blood pressure after a short rest.', grade: 'close',
            why: 'Rechecking blood pressure is useful, but waiting for a repeat reading leaves the dizziness itself unassessed. Check on Dos and review his current vitals first.',
            after: { vitals: vitals(94, 98, 108, 72), says: 'I feel more lightheaded now.', mood: 'dizzy', note: 'While you wait, Dos feels more lightheaded but stays alert. His blood pressure falls and his heart rate rises, so reassess him before moving on.' },
          },
          {
            text: 'Review the medication record before assessing Dos.', grade: 'wrong',
            why: 'The medication record can help explain the dizziness, but reviewing it first delays a bedside assessment. A new symptom takes priority over the chart review.',
            after: { vitals: vitals(112, 98, 86, 54), says: 'I think I’m going to faint.', note: 'During the delay, Dos nearly faints. His blood pressure drops sharply and his heart rate rises. He needs urgent reassessment and escalation.' },
          },
        ],
      },
      {
        says: 'It gets worse when I sit up. I took a new blood pressure pill this morning.',
        mood: 'dizzy', pose: 'raised', vitals: vitals(90, 98, 110, 72),
        question: 'Which cues do you need next?',
        options: [
          {
            text: 'Ask Dos to walk to the bathroom and see if it passes.', grade: 'wrong',
            why: 'Walking while dizzy puts Dos at risk of a fall. Find out what happens to his blood pressure before he moves around.',
            after: { vitals: vitals(116, 98, 84, 52), says: 'My legs gave way.', note: 'Dos sways after two steps and you help him back to bed. His blood pressure has dropped sharply.' },
          },
          {
            text: 'Compare lying and standing blood pressure, with help close by.', grade: 'right',
            why: 'Dizziness on sitting up after a new blood pressure medicine suggests a postural drop. Comparing positions shows it, and help close by prevents a fall.',
            after: { vitals: vitals(88, 98, 118, 76), note: 'Lying down, Dos reads 118/76 and feels steadier. You now have a baseline to compare with his standing pressure.' },
          },
          {
            text: 'Check one blood pressure lying down, then chart it.', grade: 'close',
            why: 'The lying pressure is half of the picture. His dizziness starts when he changes position, so you also need a standing reading.',
            after: { vitals: vitals(98, 98, 104, 66), says: 'It came back when I sat up again.', mood: 'dizzy', note: 'The lying reading looked normal, but Dos sat up and the dizziness came back. His heart rate is rising.' },
          },
        ],
      },
      {
        says: 'Whoa. The room spun when I stood up.',
        mood: 'unwell', pose: 'raised', vitals: vitals(108, 98, 88, 58),
        question: 'Blood pressure fell from 118/76 lying to 88/58 standing. What now?',
        options: [
          {
            text: 'Lay Dos flat and check on him at the next round.', grade: 'close',
            why: 'Lying flat is the right start, but the cause is still there. The prescriber needs to know today, and Dos needs fall precautions.',
            after: { vitals: vitals(98, 98, 98, 62), says: 'I tried to get up. Bad idea.', mood: 'dizzy', pose: 'flat', note: 'Dos improved for a while, then tried to get up alone and felt faint again. Nobody has reviewed the medicine yet.' },
          },
          {
            text: 'Sit Dos upright and give the next dose on time.', grade: 'wrong',
            why: 'Sitting upright can keep his pressure low, and another dose could lower it further. Hold the dose and ask the prescriber.',
            after: { vitals: vitals(122, 97, 78, 46), says: 'Everything is going dark.', note: 'Dos turns pale and is slow to answer. His blood pressure keeps falling and he needs help now.' },
          },
          {
            text: 'Lay Dos flat, set fall precautions, and call the prescriber.', grade: 'right',
            why: 'Lying flat helps blood reach the brain, and fall precautions keep Dos safe. The prescriber needs to review the medicine before the next dose.',
            after: { status: 'improving', vitals: vitals(84, 98, 114, 74), says: 'That helps already.', mood: 'calm', pose: 'flat', note: 'Dos feels better lying flat and his blood pressure is recovering. The prescriber is reviewing the medicine.' },
          },
        ],
      },
      {
        says: 'That is much better. The room stopped spinning.',
        mood: 'calm', pose: 'flat', vitals: vitals(84, 98, 114, 74),
        question: 'How do you check that the plan worked?',
        options: [
          {
            text: 'Repeat vitals, ask about dizziness, and document the response.', grade: 'right',
            why: 'You need both the readings and how Dos feels to show that the plan worked. Documenting it lets the next nurse continue safely.',
            after: { vitals: vitals(78, 98, 118, 76), note: 'Dos reports no dizziness and his readings are back near his baseline. He knows to call for help before getting up.' },
          },
          {
            text: 'Let Dos get up alone now that he feels better.', grade: 'wrong',
            why: 'His pressure can drop again when he stands. Dos needs a recheck first, and help the next time he gets up.',
            after: { vitals: vitals(114, 98, 86, 54), says: 'I nearly fell.', note: 'Dos stands up, sways, and grabs the rail. You help him back to bed with a low blood pressure.' },
          },
          {
            text: 'Ask Dos how he feels and skip the repeat vitals.', grade: 'close',
            why: 'How Dos feels matters, but feeling better is only half of the evidence. The readings show whether his pressure has recovered.',
            after: { vitals: vitals(94, 98, 104, 66), says: 'I feel fine. I think.', mood: 'dizzy', note: 'Dos says he is fine, but his blood pressure is drifting down and nobody has noticed yet.' },
          },
        ],
      },
    ],
  },

  'post-op-assessment': {
    number: '021',
    domain: 'Medical-Surgical',
    title: 'Restless after surgery',
    brief: 'AJ returned from abdominal surgery two hours ago.',
    bed: '05',
    patient: { name: 'AJ', age: 45, status: 'Post-op', colors: { h: '#6b3f24', l: '#8d5935', s: '#d99a6c', d: '#b87850', g: '#5aa9d0', G: '#3a7fa6' } },
    steps: [
      {
        says: 'I feel cold, and I can’t get settled.',
        mood: 'unwell', pose: 'raised', vitals: vitals(112, 95, 102, 64),
        question: 'What should you do first?',
        options: [
          {
            text: 'Bring a warm blanket and come back in 30 minutes.', grade: 'wrong',
            why: 'A blanket is kind, but restlessness with a fast heart rate can be an early sign of bleeding. Thirty minutes is too long to wait.',
            after: { vitals: vitals(130, 92, 82, 48), says: 'I can’t… keep my eyes open.', note: 'When you return, AJ is pale and hard to wake. The blood pressure has fallen sharply and AJ needs urgent help.' },
          },
          {
            text: 'Check airway, breathing, circulation, and a full set of vitals.', grade: 'right',
            why: 'Restlessness, cool skin, and a fast heart rate after surgery need a full check right away.',
            after: { vitals: vitals(112, 95, 102, 64), note: 'AJ is awake with a clear airway. The heart rate is still fast and the skin is cool, so look for the cause.' },
          },
          {
            text: 'Check AJ’s pain score first.', grade: 'close',
            why: 'Pain can cause restlessness, but it does not explain cool skin. Check airway, breathing, and circulation before pain.',
            after: { vitals: vitals(118, 94, 98, 60), says: 'It’s not really pain. I just feel wrong.', note: 'AJ’s pain is mild, yet the heart rate keeps rising. Something else is going on.' },
          },
        ],
      },
      {
        says: 'My belly feels tight, and I’m so thirsty.',
        mood: 'unwell', pose: 'raised', vitals: vitals(118, 95, 96, 60),
        question: 'Which cues do you need next?',
        options: [
          {
            text: 'Check the dressing, the drain, under AJ, and urine output.', grade: 'right',
            why: 'Blood can collect under the patient or inside the abdomen. Low urine output is another warning sign.',
            after: { status: 'worsening', vitals: vitals(120, 94, 94, 58), note: 'You find fresh blood on the dressing and very little urine. AJ is still awake, and you have found the likely cause early.' },
          },
          {
            text: 'Look at the front of the dressing only.', grade: 'close',
            why: 'The dressing is a good place to start, but blood can run underneath or stay inside. Check the drain, under AJ, and urine output too.',
            after: { vitals: vitals(124, 94, 90, 56), says: 'The sheet feels wet.', note: 'The front looked almost dry, but blood has pooled under AJ. The blood pressure is falling.' },
          },
          {
            text: 'Offer a large drink and ask about appetite.', grade: 'wrong',
            why: 'Drinking is not safe yet, because AJ may need to go back to surgery. Thirst here can be a sign of blood loss.',
            after: { vitals: vitals(132, 92, 80, 46), says: 'I feel sick.', note: 'AJ vomits and becomes faint. The bleeding was missed and the blood pressure has dropped sharply.' },
          },
        ],
      },
      {
        says: 'I feel… really faint.',
        mood: 'dizzy', pose: 'raised', vitals: vitals(126, 93, 86, 52),
        question: 'The dressing is soaked with fresh blood. What now?',
        options: [
          {
            text: 'Add another dressing, then look for the surgeon.', grade: 'close',
            why: 'Covering the wound helps a little, but it needs firm pressure, and AJ should not be left alone. Call for help from the bedside.',
            after: { vitals: vitals(132, 92, 80, 48), says: 'Where… did you go?', note: 'The new dressing soaks through while you are away. AJ is weaker and the heart rate is climbing.' },
          },
          {
            text: 'Help AJ walk to a chair.', grade: 'wrong',
            why: 'Standing can drop the pressure further and cause a collapse. AJ needs to lie flat while help is on the way.',
            after: { vitals: vitals(142, 89, 68, 38), says: '…', note: 'AJ collapses at the bedside and is lowered back to bed. This is now life-threatening.' },
          },
          {
            text: 'Call for urgent help, press on the wound, and lay AJ flat.', grade: 'right',
            why: 'This is an emergency. Get help, control the bleeding, and support circulation.',
            after: { status: 'improving', vitals: vitals(98, 97, 108, 68), says: 'Okay… I can hear you.', mood: 'calm', pose: 'flat', mask: true, note: 'The team arrives and starts oxygen and fluids. The bleeding slows and AJ’s blood pressure begins to recover.' },
          },
        ],
      },
      {
        says: 'I’m a bit warmer now. Thank you for staying.',
        mood: 'calm', pose: 'flat', mask: true, vitals: vitals(98, 97, 108, 68),
        question: 'The team has started treatment. What do you do next?',
        options: [
          {
            text: 'Go back to hourly checks.', grade: 'close',
            why: 'Checking again is right, but hourly is too far apart. Bleeding can start again quickly.',
            after: { vitals: vitals(112, 96, 98, 60), says: 'I’m getting cold again.', note: 'Between checks, AJ’s heart rate climbs and the pressure slips. The change is noticed late.' },
          },
          {
            text: 'Repeat vitals often, recheck the wound, and report any change.', grade: 'right',
            why: 'Frequent checks catch new bleeding early and show whether treatment is working.',
            after: { vitals: vitals(90, 98, 114, 72), note: 'The dressing stays dry and each set of vitals is better than the last. The surgeon has your report.' },
          },
          {
            text: 'Chart that the bleeding is resolved.', grade: 'wrong',
            why: 'One better set of readings is not enough to call it resolved. AJ still needs close watching.',
            after: { vitals: vitals(128, 93, 84, 50), says: 'I feel faint again.', note: 'The bleeding starts again and nobody is watching for it. AJ’s blood pressure drops sharply.' },
          },
        ],
      },
    ],
  },

  'respiratory-distress': {
    number: '027',
    domain: 'Emergency / Trauma',
    title: 'Short of breath',
    brief: 'Kai has asthma and just arrived.',
    bed: '01',
    patient: { name: 'Kai', age: 31, status: 'Emergency', colors: { h: '#2b211f', l: '#4a3935', s: '#b97a4e', d: '#96593a', g: '#8a6fd1', G: '#6a52ab' } },
    steps: [
      {
        says: 'I can’t… catch… my breath.',
        mood: 'unwell', pose: 'raised', vitals: vitals(118, 89, 138, 86),
        question: 'What should you do first?',
        options: [
          {
            text: 'Take a full health history.', grade: 'close',
            why: 'The history will help later, but Kai can barely speak. Support breathing first and ask the long questions afterwards.',
            after: { vitals: vitals(122, 87, 140, 88), says: 'Can’t… talk…', note: 'Answering questions tires Kai. Breathing is faster and the oxygen level is slipping.' },
          },
          {
            text: 'Lay Kai flat to rest.', grade: 'wrong',
            why: 'Lying flat makes it harder for the chest to expand. Kai needs to sit upright.',
            after: { vitals: vitals(132, 82, 146, 92), says: 'Can’t… breathe!', pose: 'flat', note: 'Lying flat, Kai panics and the oxygen level drops quickly. Breathing needs urgent support.' },
          },
          {
            text: 'Sit Kai upright and check airway, breathing, and oxygen level.', grade: 'right',
            why: 'Sitting upright helps the lungs expand, and breathing is the priority.',
            after: { status: 'worsening', vitals: vitals(118, 89, 138, 86), note: 'Kai’s airway is clear, but breathing is fast and the oxygen level is still low. Find out how severe the attack is.' },
          },
        ],
      },
      {
        says: 'My chest… is tight. Inhaler… didn’t help.',
        mood: 'unwell', pose: 'raised', vitals: vitals(120, 88, 140, 86),
        question: 'Which cues do you need next?',
        options: [
          {
            text: 'Listen to the lungs, count breaths, and ask when the inhaler was last used.', grade: 'right',
            why: 'Wheezing, breathing rate, and inhaler use show how severe the attack is.',
            after: { status: 'worsening', vitals: vitals(122, 88, 138, 86), note: 'You hear wheezing on both sides and count 32 breaths a minute. Kai used the inhaler twice in the last hour.' },
          },
          {
            text: 'Ask Kai to walk so you can test breathing.', grade: 'wrong',
            why: 'Activity uses oxygen that Kai does not have to spare. Gather cues while Kai stays upright and still.',
            after: { vitals: vitals(136, 81, 148, 92), says: 'Help…', note: 'Kai manages three steps and has to stop. The oxygen level drops sharply and Kai cannot finish a word.' },
          },
          {
            text: 'Watch the oxygen reading for a few more minutes.', grade: 'close',
            why: 'The oxygen level is an important cue, but it does not show the cause. Listen to the lungs and count breaths as well.',
            after: { vitals: vitals(124, 86, 140, 88), says: 'It’s… getting… tighter.', note: 'The reading slips while you watch. Kai is using neck muscles to breathe.' },
          },
        ],
      },
      {
        says: 'So… tired…',
        mood: 'dizzy', pose: 'raised', vitals: vitals(126, 87, 136, 84),
        question: 'You hear wheezing on both sides, and Kai is tiring. What now?',
        options: [
          {
            text: 'Give a sedative to help Kai relax.', grade: 'wrong',
            why: 'Sedatives can slow breathing and are dangerous in a severe asthma attack.',
            after: { vitals: vitals(138, 76, 104, 62), says: '…', mood: 'dizzy', note: 'Kai becomes drowsy and breathing turns slow and shallow. This is now life-threatening.' },
          },
          {
            text: 'Call for help, start oxygen, and give the prescribed bronchodilator.', grade: 'right',
            why: 'Tiring is a danger sign. Kai needs oxygen, open airways, and the emergency team now.',
            after: { status: 'improving', vitals: vitals(104, 95, 128, 82), says: 'That’s… better.', mood: 'calm', mask: true, note: 'With oxygen and the bronchodilator, the wheezing eases. Kai’s oxygen level climbs and breathing slows down.' },
          },
          {
            text: 'Start oxygen and check again in 20 minutes.', grade: 'close',
            why: 'Oxygen helps, but it does not open the airways. Kai also needs the bronchodilator and the emergency team.',
            after: { vitals: vitals(130, 89, 140, 88), says: 'Still… tight.', mask: true, note: 'The oxygen level rises slightly, but the wheezing continues and Kai is tiring.' },
          },
        ],
      },
      {
        says: 'Okay. I can talk again.',
        mood: 'calm', pose: 'raised', mask: true, vitals: vitals(98, 96, 126, 80),
        question: 'How do you check that the treatment worked?',
        options: [
          {
            text: 'Take the oxygen off now that the reading is 96%.', grade: 'wrong',
            why: 'The reading is good because of the oxygen. Reduce it only as the care plan directs.',
            after: { vitals: vitals(124, 86, 138, 86), says: 'It’s… coming back.', mask: false, note: 'Without oxygen, Kai’s level falls within minutes and the wheezing returns.' },
          },
          {
            text: 'Check the oxygen reading and leave the lungs for later.', grade: 'close',
            why: 'The oxygen reading helps, but it can look good while the airways are still tight. Listen to the lungs too.',
            after: { vitals: vitals(108, 93, 130, 82), says: 'My chest feels a bit tight.', note: 'The reading looked fine at first, but mild wheezing has returned and nobody has heard it yet.' },
          },
          {
            text: 'Listen to the lungs again, recheck breathing and oxygen, and document.', grade: 'right',
            why: 'Comparing before and after shows whether the airways are really opening.',
            after: { vitals: vitals(90, 97, 122, 78), note: 'The lungs sound much clearer and Kai speaks in full sentences. The team has your notes for the next check.' },
          },
        ],
      },
    ],
  },
};

export default simulationCases;
