// Each row follows the numbering in the supplied paper. Slashes separate accepted variants.
const key = (...rows) => rows.join(';').split(';').map(value=>value.split('/'));
// Original speaking supplements for the four local papers.
export const speakingSets={
  bd1:[
    'What do you study or do for work? Which part of your routine do you enjoy? How has your routine changed?',
    'Describe a time someone gave you helpful advice. Say who gave it, what the situation was, what you did and why the advice mattered.',
    'Why do people seek professional advice? When might advice from a friend be more useful? How could schools help students evaluate advice?'],
  bd2:[
    'Are there festivals where you live? Which activities do you enjoy? Have your tastes changed since childhood?',
    'Describe an event you helped to organise. Say where it took place, who came, what you did and what you learned.',
    'What makes a public event accessible? Who should pay for community festivals? How can organisers tell whether an event was successful?'],
  bd3:[
    'How do people spend time outdoors near your home? Do you prefer activities alone or with others? Why?',
    'Describe a practical skill you would like to learn. Explain where you could learn it, what equipment you would need and how you would know you had improved.',
    'Why do adults return to learning? How do practical skills differ from academic knowledge? When is public funding for training justified?'],
  bd4:[
    'What do you like to make yourself? Who taught you? Is it easy to find materials locally?',
    'Describe a class you would recommend. Say what was taught, how the teacher organised it, what you found difficult and why you recommend it.',
    'Should schools devote more time to creative subjects? How can teachers assess creativity fairly? What changes when a class moves online?']
};
export const papers = {
  bd1: {
    title:'Practice Test 1', tracks:4, readingPage:5, writingPage:17,
    listening:key('Jamieson;afternoon;communication;week;10/ten;suit;passport;personality;feedback;time',
      'A;B;A;C;river;1422;top;pass;steam;capital','G;F;A;E;B;C;C;A;B;D',
      'shelter;oil;roads;insects;grass/grasses;water;soil;dry;simple;nest/nests'),
    reading:key('oval;husk;seed;mace;FALSE;NOT GIVEN;TRUE;Arabs;plague;lime;Run;Mauritius;tsunami',
      'C;B;E;G;D;human error;car-sharing/car sharing;ownership;mileage;C;D;A;E',
      'A;C;C;D;A;B;E;A;D;E;B;expeditions/unique expeditions;uncontacted/isolated;surface/land surface'),
    pairs:{listening:[29],reading:[23,25]}
  },
  bd2: {
    title:'Practice Test 2', tracks:4, readingPage:7, writingPage:19,
    listening:key('Eustatis;review;dance;Chat;healthy;posters;wood;lake;insects;blog',
      'C;A;B;C;E;C;B;A;G;D','B;D;B;C;G;B;D;C;H;F',
      'irrigation;women;wire/wires;seed/seeds;posts;transport;preservation;fish/fishes;bees;design'),
    reading:key('B;C;F;D;E;A;safety;traffic;carriageway;mobile;dangerous;communities;healthy',
      'F;A;D;A;genetic traits;heat loss;ears;fat/insulating fat;emissions/carbon emissions;B;C;A;C',
      'C;A;B;B;D;F;H;C;D;E;NOT GIVEN;YES;NO;NO'),
    pairs:{listening:[21,23],reading:[]}
  },
  bd3: {
    title:'Additional Practice Test 1', tracks:1, readingPage:7, writingPage:20,
    listening:key('10/ten;weather;safety;discount;dictionary;certificate;towel;café/cafe;videos;lockers',
      'A;B;A;A;A;C;C;A;B;C','B;D;C;E;G;B;F;H;A;E',
      'metal/metals;slow;demand;equator;recycle;fungus;weather;strong;roots;soil'),
    reading:key('mining;education;notes;journals;Venice;canteen;friends;TRUE;NOT GIVEN;FALSE;NOT GIVEN;TRUE;TRUE',
      'C;B;A;G;breath;questionnaire;wellbeing;depression;C;A;B;D;C','B;A;C;A;H;E;I;A;G;C;YES;NOT GIVEN;NO;YES'),
    pairs:{listening:[21,23],reading:[]}
  },
  bd4: {
    title:'Additional Practice Test 2', tracks:1, readingPage:7,
    listening:key('13 January/13th January/January 13/January 13th/13th of January/the 13th of January/13.01/13.1;48/forty-eight/forty eight;pizza;India;mirror;6 April/6th April/April 6/April 6th/6th of April/the 6th of April/06.04/6.4;natural;67.50/67.5/sixty-seven fifty;shirt;hammer',
      'B;E;C;D;F;B;D;A;H;E','B;E;C;D;A;C;C;D;F;A',
      'pollution;tax;chocolate;timing;cost;rules;diving;vegan;wifi/wi-fi;videos'),
    // Teaching key inferred from the three supplied passages. No accompanying Reading key.
    reading:key('rats;visual;half;temperature;vivid;TRUE;FALSE;NOT GIVEN;FALSE;TRUE;FALSE;NOT GIVEN;NOT GIVEN',
      'E;G;C;D;B;A;B;D;prosperity;whistles;bodies;ancestors;jewellery/jewelry',
      'B;A;C;F;G;I;C;A;D;NO;NOT GIVEN;NO;YES;B'),
    pairs:{listening:[11,13,21,23,25],reading:[20]}
  }
};

function normalize(value) {
  return String(value ?? '').trim().toLowerCase().replace(/\s+/g,' ').replace(/[‐‑–]/g,'-');
}
export function markPaper(paper,mode,values) {
  const keys=paper[mode];
  const matches=(i,value)=>keys[i].some(word=>normalize(word)===normalize(value));
  const responses=keys.map((variants,i)=>({index:i,prompt:'Question '+(i+1),value:values[i] || '',expected:variants.join(' / '),ok:matches(i,values[i])}));
  for(const n of paper.pairs[mode]){
    const available=new Set([n-1,n]);
    for(const i of [n-1,n]){
      const matched=[...available].find(j=>matches(j,values[i]));
      responses[i].ok=matched!==undefined;
      if(responses[i].ok) available.delete(matched);
      responses[i].expected=keys[n-1][0]+' + '+keys[n][0]+' (any order)';
    }
  }
  return {responses,correct:responses.filter(r=>r.ok).length,total:keys.length};
}

export const courseFiles = [
  ['ielts-listening-bd','Listening strategies'],['ielts-reading-t1-1','Reading workshop'],['ielts-writing-task-1-1-bd','Academic Writing Task 1'],
  ['bar-task','Bar charts'],['map-task','Map descriptions'],['mixed-task','Mixed charts'],['pie-chart-task','Pie charts'],
  ['process-description-task','Processes'],['table-task','Tables'],['task-1-graph','Line graphs'],
  ['advantages-disadvantages','Advantages and disadvantages'],['discussion-opinion','Discuss both views'],
  ['opinion-agree-disagree','Agree or disagree'],['problem-solution','Problems and solutions'],['two-parts-essay','Two-part essays']
].map(([id,name])=>({paper:'bd-'+id,name}));

// Inclusive end number and response format, in printed order.
const formats={
  bd1:{listening:[[10,'completion'],[14,'choice'],[20,'completion'],[26,'matching'],[30,'choice'],[40,'completion']],
    reading:[[4,'completion'],[7,'claims'],[13,'completion'],[18,'matching'],[22,'completion'],[32,'choice'],[37,'matching'],[40,'completion']]},
  bd2:{listening:[[10,'completion'],[14,'choice'],[20,'map'],[24,'choice'],[30,'matching'],[40,'completion']],
    reading:[[6,'matching'],[13,'completion'],[17,'matching'],[22,'completion'],[26,'matching'],[31,'choice'],[36,'completion'],[40,'claims']]},
  bd3:{listening:[[10,'completion'],[16,'choice'],[20,'matching'],[24,'choice'],[30,'matching'],[40,'completion']],
    reading:[[7,'completion'],[13,'claims'],[17,'matching'],[21,'completion'],[26,'matching'],[30,'choice'],[36,'completion'],[40,'claims']]},
  bd4:{listening:[[10,'completion'],[14,'choice'],[20,'map'],[26,'choice'],[40,'completion']],
    reading:[[5,'completion'],[13,'claims'],[19,'matching'],[21,'choice'],[26,'completion'],[29,'choice'],[35,'completion'],[39,'claims'],[40,'choice']]}
};
export function formatScores(id,mode,responses){
  const scores=new Map();
  for(const r of responses){
    const format=formats[id][mode].find(([end])=>r.index+1<=end)[1];
    const group=scores.get(format) || {format,skill:mode,correct:0,total:0};
    group.total++;
    group.correct+=Number(r.ok);
    scores.set(format,group);
  }
  return [...scores.values()];
}
