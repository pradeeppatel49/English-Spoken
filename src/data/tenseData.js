export const tenses = [
  {
    slug:'simple-present', name:'Simple Present Tense', hindiName:'साधारण वर्तमान काल', category:'Present',
    definition:'Used for habits, routines, general truths and repeated actions.', hindiDefinition:'आदतों, रोज़ाना के कार्यों, सामान्य सत्य और बार-बार होने वाली क्रियाओं के लिए उपयोग होता है.',
    purpose:'यह काल बताता है कि कोई काम नियमित रूप से होता है, हमेशा सच है या रोज़ की आदत है.',
    formulaAff:'Subject + V1 (+ s/es) + Object', formulaNeg:'Subject + do/does + not + V1 + Object', formulaQ:'Do/Does + Subject + V1 + Object?', formulaWh:'Wh-word + do/does + Subject + V1 + Object?',
    rules:[
      ['Use do with I, you, we and they.','I/we/you/they के साथ do का उपयोग करें।','I do exercise every morning.','मैं हर सुबह व्यायाम करता हूँ।'],
      ['Use does with he, she and it.','He/she/it के साथ does का उपयोग करें।','She drinks milk.','वह दूध पीती है।'],
      ['Add s or es to the verb with a singular third person.','एकवचन तीसरे व्यक्ति के साथ क्रिया में s/es जोड़ें।','He watches TV.','वह टीवी देखता है।'],
      ['Use every day, always, usually and often for routines.','नियमित कार्यों के लिए every day, always, usually और often का उपयोग करें।','We always reach on time.','हम हमेशा समय पर पहुँचते हैं।']
    ],
    structures:[
      ['Affirmative','Subject + V1 (+s/es) + Object','Rina reads a book.','रीना एक किताब पढ़ती है।'],
      ['Negative','Subject + do/does + not + V1 + Object','Rina does not read comics.','रीना कॉमिक्स नहीं पढ़ती।'],
      ['Interrogative','Do/Does + Subject + V1 + Object?','Does Rina read daily?','क्या रीना रोज़ पढ़ती है?'],
      ['Negative Interrogative','Do/Does + Subject + not + V1 + Object?','Does Rina not read daily?','क्या रीना रोज़ नहीं पढ़ती?'],
      ['WH Question','Wh-word + do/does + Subject + V1 + Object?','Why does Rina read?','रीना क्यों पढ़ती है?']
    ],
    table:[['I/you/we/they','do','V1','I study English.'],['He/she/it','does','V1 + s/es','He studies English.']],
    timeExpressions:[['Every day','हर दिन','Daily habit'],['Usually','आमतौर पर','Regular tendency'],['Always','हमेशा','Permanent habit'],['Never','कभी नहीं','Complete absence']],
    mistakes:[['He go to school.','He goes to school.','Singular third-person verbs take s/es.','एकवचन तीसरे व्यक्ति के साथ क्रिया में s/es लगता है।'],['I doesn’t cook.','I do not cook.','Use do with I.','I के साथ do का उपयोग करें।'],['She don’t like tea.','She does not like tea.','Use does with she.','She के साथ does का उपयोग करें.'],['Do he play?','Does he play?','Does is correct for he.','He के साथ does सही है।'],['We studies together.','We study together.','Plural subjects use base verb.','बहुवचन subjects के साथ मूल क्रिया लगती है।'],['He is have a car.','He has a car.','Do not add is before ordinary possession.','साधारण possession से पहले is नहीं लगाते।'],['I plays cricket.','I play cricket.','I uses V1 without s.','I के साथ s नहीं लगाते।'],['Yesterday I go.','Yesterday I went.','Use past tense for yesterday.','Yesterday के साथ past verb लगती है।'],['She always are late.','She is always late.','A singular subject needs is.','एकवचन subject के साथ is लगता है।'],['They does not come.','They do not come.','Plural subjects use do.','बहुवचन subject के साथ do लगता है।']],
    comparison:'Use Simple Present for habits and facts; use Present Continuous for actions happening now.'
  },
  {
    slug:'present-continuous', name:'Present Continuous Tense', hindiName:'वर्तमान अपूर्ण काल', category:'Present',
    definition:'Used for an action happening now or around the present time.', hindiDefinition:'अभी हो रही या वर्तमान के आसपास चल रही क्रिया के लिए उपयोग होता है.',
    purpose:'यह बताता है कि काम बोलते समय या अस्थायी अवधि में जारी है.',
    formulaAff:'Subject + is/am/are + V-ing', formulaNeg:'Subject + is/am/are + not + V-ing', formulaQ:'Is/Am/Are + Subject + V-ing?', formulaWh:'Wh-word + is/am/are + Subject + V-ing?',
    rules:[['Use am with I.','I के साथ am का उपयोग करें।','I am learning now.','मैं अभी सीख रहा हूँ।'],['Use is with he, she and it.','He/she/it के साथ is का उपयोग करें।','She is cooking.','वह खाना बना रही है।'],['Use are with you, we and they.','You/we/they के साथ are का उपयोग करें।','They are studying.','वे पढ़ रहे हैं।'],['Add ing to the main verb.','मुख्य क्रिया में ing जोड़ें।','We are waiting.','हम प्रतीक्षा कर रहे हैं।']],
    structures:[['Affirmative','Subject + is/am/are + V-ing','I am reading.','मैं पढ़ रहा हूँ।'],['Negative','Subject + is/am/are + not + V-ing','I am not reading.','मैं नहीं पढ़ रहा हूँ।'],['Interrogative','Is/Am/Are + Subject + V-ing?','Are you reading?','क्या तुम पढ़ रहे हो?'],['Negative Interrogative','Is/Am/Are + Subject + not + V-ing?','Are you not reading?','क्या तुम नहीं पढ़ रहे हो?'],['WH Question','Wh-word + is/am/are + Subject + V-ing?','What are you reading?','तुम क्या पढ़ रहे हो?']],
    table:[['I','am','V-ing','I am working.'],['He/she/it','is','V-ing','She is working.'],['You/we/they','are','V-ing','They are working.']],
    timeExpressions:[['Now','अब','Action at speaking time'],['At the moment','इस समय','Temporary action'],['Right now','अभी इसी समय','Immediate action'],['Today','आज','Current period']],
    mistakes:[['I are working.','I am working.','Use am with I.','I के साथ am लगता है।'],['He am sleeping.','He is sleeping.','Use is with he.','He के साथ is लगता है।'],['They is coming.','They are coming.','Use are with they.','They के साथ are लगता है।'],['She reading a book.','She is reading a book.','The tense needs a helping verb.','इस tense में helping verb जरूरी है।'],['I am play.','I am playing.','Use V-ing.','V-ing लगाएं।'],['Are she waiting?','Is she waiting?','Use is with she.','She के साथ is लगाएं।'],['We not studying.','We are not studying.','Add are and not.','are और not लगाएं।'],['He do working.','He is working.','Do not use do here.','यहाँ do का उपयोग न करें।'],['I am know.','I know.','Know is usually stative.','Know सामान्यतः stative verb है।'],['What you doing?','What are you doing?','Include are.','are लगाएं।']],
    comparison:'Present Continuous describes an action in progress; Simple Present describes routines and facts.'
  },
  {
    slug:'present-perfect', name:'Present Perfect Tense', hindiName:'पूर्ण वर्तमान काल', category:'Present',
    definition:'Used for completed actions connected to the present, experiences and unfinished periods.', hindiDefinition:'वर्तमान से जुड़े पूरे हुए काम, अनुभव और अभी जारी अवधि के लिए उपयोग होता है.',
    purpose:'यह बता सकता है कि कोई काम अभी-अभी हुआ है, अनुभव हुआ है या परिणाम अभी मौजूद है.',
    formulaAff:'Subject + have/has + V3', formulaNeg:'Subject + have/has + not + V3', formulaQ:'Have/Has + Subject + V3?', formulaWh:'Wh-word + have/has + Subject + V3?',
    rules:[['Use have with I, you, we and they.','I/you/we/they के साथ have का उपयोग करें।','We have finished.','हमने पूरा कर लिया है।'],['Use has with he, she and it.','He/she/it के साथ has का उपयोग करें।','She has finished.','उसने पूरा कर लिया है।'],['Use V3 for the main verb.','मुख्य क्रिया का तीसरा रूप लगाएं।','I have eaten.','मैंने खा लिया है।'],['Use since for a starting point and for for a duration.','शुरुआत के लिए since और अवधि के लिए for लगाएं।','I have lived here for five years.','मैं यहाँ पाँच साल से रहता हूँ।']],
    structures:[['Affirmative','Subject + have/has + V3','She has completed her work.','उसने अपना काम पूरा कर लिया है।'],['Negative','Subject + have/has + not + V3','They have not arrived.','वे नहीं पहुँचे हैं।'],['Interrogative','Have/Has + Subject + V3?','Have they arrived?','क्या वे पहुँच गए हैं?'],['Negative Interrogative','Have/Has + Subject + not + V3?','Has she not called?','क्या उसने कॉल नहीं किया?'],['WH Question','Wh-word + have/has + Subject + V3?','Where have you been?','तुम कहाँ रहे हो?']],
    table:[['I/you/we/they','have','V3','I have written.'],['He/she/it','has','V3','She has written.']],
    timeExpressions:[['Already','पहले ही','Earlier than expected'],['Yet','अब तक','Unfinished or not done'],['Just','अभी-अभी','Very recent'],['Since','के बाद से','Starting point'],['For','तक/से','Duration']],
    mistakes:[['I have go.','I have gone.','Use V3 after have/has.','Have/has के बाद V3 लगाएं।'],['She have finished.','She has finished.','Use has with she.','She के साथ has लगाएं।'],['I has seen it.','I have seen it.','Use have with I.','I के साथ have लगाएं।'],['Have you went?','Have you gone?','Use gone, the V3.','gone यानी V3 लगाएं।'],['He did finish it.','He has finished it.','Do not add did in Present Perfect.','Present Perfect में did न लगाएं।'],['Since two hours.','For two hours.','Use since with a starting time.','Starting time से पहले since लगाएं।'],['I am lived here.','I have lived here.','Use have/has, not am.','am की जगह have/has लगाएं।'],['Have he done?','Has he done?','Use has with he.','He के साथ has लगाएं।'],['They has left.','They have left.','Use have with they.','They के साथ have लगाएं।'],['Yesterday I have called.','Yesterday I called.','Use Simple Past with yesterday.','Yesterday के साथ Past tense लगाएं।']],
    comparison:'Present Perfect uses have/has + V3 and links past to present; Simple Past uses V2 and names a finished past time.'
  },
  {
    slug:'present-perfect-continuous', name:'Present Perfect Continuous Tense', hindiName:'पूर्ण अपूर्ण वर्तमान काल', category:'Present',
    definition:'Used for an action that began in the past and is still continuing or has just stopped.', hindiDefinition:'वर्तमान तक जारी या हाल ही में रुकी हुई पुरानी क्रिया के लिए उपयोग होता है.',
    purpose:'यह काम की अवधि और निरंतरता पर जोर देता है.',
    formulaAff:'Subject + have/has + been + V-ing', formulaNeg:'Subject + have/has + not + been + V-ing', formulaQ:'Have/Has + Subject + been + V-ing?', formulaWh:'Wh-word + have/has + Subject + been + V-ing?',
    rules:[['Use have been with I, you, we and they.','I/you/we/they के साथ have been लगाएं।','We have been waiting.','हम प्रतीक्षा करते आ रहे हैं।'],['Use has been with he, she and it.','He/she/it के साथ has been लगाएं।','He has been reading.','वह पढ़ता आ रहा है।'],['Use for with a period and since with a starting point.','अवधि के लिए for और शुरुआत के लिए since लगाएं।','I have been working since morning.','मैं सुबह से काम करता आ रहा हूँ।'],['Use V-ing for the main verb.','मुख्य क्रिया का ing रूप लगाएं।','She has been studying.','वह पढ़ती आ रही है।']],
    structures:[['Affirmative','Subject + have/has + been + V-ing','It has been raining.','बारिश होती रही है।'],['Negative','Subject + have/has + not + been + V-ing','It has not been raining.','बारिश नहीं हुई है।'],['Interrogative','Have/Has + Subject + been + V-ing?','Has it been raining?','क्या बारिश हो रही रही है?'],['Negative Interrogative','Have/Has + Subject + not + been + V-ing?','Has it not been raining?','क्या बारिश नहीं हुई है?'],['WH Question','Wh-word + have/has + Subject + been + V-ing?','How long have you been waiting?','आप कब से प्रतीक्षा कर रहे हैं?']],
    table:[['I/you/we/they','have been','V-ing','We have been learning.'],['He/she/it','has been','V-ing','He has been learning.']],
    timeExpressions:[['Since morning','सुबह से','Starting point'],['For two hours','दो घंटे से','Duration'],['All day','पूरा दिन','Full period'],['Lately','हाल ही में','Recent continuing action']],
    mistakes:[['I have been work.','I have been working.','Use V-ing after been.','been के बाद V-ing लगाएं।'],['She have been studying.','She has been studying.','Use has with she.','She के साथ has लगाएं।'],['They has been waiting.','They have been waiting.','Use have with they.','They के साथ have लगाएं।'],['I have work.','I have been working.','Use been when continuity is emphasized.','निरंतरता के लिए been लगाएं।'],['He been running.','He has been running.','Add has.','has लगाएं।'],['Since two hours I have been waiting.','I have been waiting for two hours.','Use for with a duration.','अवधि से पहले for लगाएं।'],['For Monday he has been.','Since Monday he has been working.','Use since with a starting day.','दिन से पहले since लगाएं।'],['Are he has been working.','Has he been working?','No are in this tense.','इस tense में are नहीं लगाएं।'],['I have been went.','I have been going.','Use been + V-ing.','been + V-ing लगाएं।'],['She has been know.','She has been knowing.','Knowing is usually stative; use has known.','Knowing सामान्यतः stative है; has known बेहतर है।']],
    comparison:'Present Perfect Continuous emphasizes duration and continuity; Present Perfect emphasizes a completed result or experience.'
  },
  {
    slug:'simple-past', name:'Simple Past Tense', hindiName:'साधारण भूतकाल', category:'Past',
    definition:'Used for a completed action at a specific time in the past.', hindiDefinition:'भूतकाल में किसी निश्चित समय पर पूरा हुए काम के लिए उपयोग होता है.',
    purpose:'यह बताता है कि कोई काम कब और कैसे खत्म हुआ.',
    formulaAff:'Subject + V2 + Object', formulaNeg:'Subject + did + not + V1 + Object', formulaQ:'Did + Subject + V1 + Object?', formulaWh:'Wh-word + did + Subject + V1 + Object?',
    rules:[['Use V2 for affirmative sentences.','Affirmative वाक्यों में V2 लगाएं।','I visited Jaipur.','मैं जयपुर गया।'],['Use did not for all subjects in the negative.','सभी subjects के लिए did not लगाएं।','We did not visit Jaipur.','हम जयपुर नहीं गए।'],['Use did in questions and V1 after it.','Questions में did लगाएं और उसके बाद V1 लगाएं।','Did you visit Jaipur?','क्या तुम जयपुर गए?'],['Use yesterday, last week and ago for past time.','भूतकाल के लिए yesterday, last week और ago लगाएं।','She arrived yesterday.','वह कल पहुँची।']],
    structures:[['Affirmative','Subject + V2 + Object','Ravi bought a phone.','रवि ने फोन खरीदा।'],['Negative','Subject + did + not + V1 + Object','Ravi did not buy a phone.','रवि ने फोन नहीं खरीदा।'],['Interrogative','Did + Subject + V1 + Object?','Did Ravi buy a phone?','क्या रवि ने फोन खरीदा?'],['Negative Interrogative','Did + Subject + not + V1 + Object?','Did Ravi not buy a phone?','क्या रवि ने फोन नहीं खरीदा?'],['WH Question','Wh-word + did + Subject + V1 + Object?','What did Ravi buy?','रवि ने क्या खरीदा?']],
    table:[['All subjects','did','V2 for affirmative / V1 with did','I went. / Did I go?']],
    timeExpressions:[['Yesterday','कल','Past day'],['Last week','पिछले सप्ताह','Past week'],['Ago','पहले','Before now'],['In 2019','2019 में','Past year']],
    mistakes:[['I eated.','I ate.','Use the irregular V2 form ate.','Irregular V2 ate लगाएं।'],['Did you went?','Did you go?','Use V1 after did.','did के बाद V1 लगाएं।'],['She didn’t saw.','She didn’t see.','Use V1 after did not.','did not के बाद V1 लगाएं।'],['He goed.','He went.','Go has an irregular past form.','Go का irregular past रूप went है।'],['I didn’t went.','I didn’t go.','Use V1 after didn’t.','didn’t के बाद V1 लगाएं।'],['Yesterday he working.','Yesterday he worked.','Add V2 worked.','V2 worked लगाएं।'],['We no visit.','We did not visit.','Use did not for negative.','Negative में did not लगाएं।'],['When she leave?','When did she leave?','Add did.','did लगाएं।'],['He finish yesterday.','He finished yesterday.','Add V2 form.','V2 रूप लगाएं।'],['Do you ate?','Did you eat?','Use did for past questions.','Past question में did लगाएं।']],
    comparison:'Simple Past describes one finished past action; Past Continuous describes an action that was in progress.'
  },
  {
    slug:'past-continuous', name:'Past Continuous Tense', hindiName:'भूतकाल अपूर्ण काल', category:'Past',
    definition:'Used for an action that was in progress at a time in the past.', hindiDefinition:'भूतकाल में किसी समय जारी रही क्रिया के लिए उपयोग होता है.',
    purpose:'यह लंबे समय तक जारी रही या बीच में हुई घटना की पृष्ठभूमि बताता है.',
    formulaAff:'Subject + was/were + V-ing', formulaNeg:'Subject + was/were + not + V-ing', formulaQ:'Was/Were + Subject + V-ing?', formulaWh:'Wh-word + was/were + Subject + V-ing?',
    rules:[['Use was with I, he, she and it.','I/he/she/it के साथ was लगाएं।','She was sleeping.','वह सो रही थी।'],['Use were with you, we and they.','You/we/they के साथ were लगाएं।','They were sleeping.','वे सो रहे थे।'],['Use V-ing after was/were.','was/were के बाद V-ing लगाएं।','I was studying.','मैं पढ़ रहा था।'],['Use while for a parallel action and when for a sudden action.','Parallel action के लिए while और अचानक हुई बात के लिए when लगाएं।','While I was cooking, he arrived.','जब मैं खाना बना रहा था, वह आया।']],
    structures:[['Affirmative','Subject + was/were + V-ing','They were watching TV.','वे टीवी देख रहे थे।'],['Negative','Subject + was/were + not + V-ing','They were not watching TV.','वे टीवी नहीं देख रहे थे।'],['Interrogative','Was/Were + Subject + V-ing?','Were they watching TV?','क्या वे टीवी देख रहे थे?'],['Negative Interrogative','Was/Were + Subject + not + V-ing?','Were they not watching TV?','क्या वे टीवी नहीं देख रहे थे?'],['WH Question','Wh-word + was/were + Subject + V-ing?','What were they watching?','वे क्या देख रहे थे?']],
    table:[['I/he/she/it','was','V-ing','He was writing.'],['You/we/they','were','V-ing','They were writing.']],
    timeExpressions:[['At 8 pm','रात 8 बजे','Exact past moment'],['While','जबकि','Parallel action'],['When','जब','Sudden interruption'],['All evening','पूरी शाम','Past duration']],
    mistakes:[['I were sleeping.','I was sleeping.','Use was with I.','I के साथ was लगाएं।'],['She was sleep.','She was sleeping.','Use V-ing.','V-ing लगाएं।'],['They was waiting.','They were waiting.','Use were with they.','They के साथ were लगाएं।'],['He is working yesterday.','He was working yesterday.','Use was for past.','Past में was लगाएं।'],['Were you went?','Were you going?','Use going after were.','were के बाद going लगाएं।'],['We not were coming.','We were not coming.','Put not after were.','not को were के बाद रखें।'],['What you were doing?','What were you doing?','Include were before the subject.','Subject से पहले were लगाएं।'],['At yesterday he was.','At 8 pm yesterday he was working.','Use a complete V-ing phrase.','पूरा V-ing phrase लगाएं।'],['While I read, she came.','While I was reading, she came.','Use Past Continuous for the ongoing action.','जारी पुरानी क्रिया में Past Continuous लगाएं।'],['Did they were waiting?','Were they waiting?','Do not use did.','did का उपयोग न करें।']],
    comparison:'Past Continuous emphasizes an ongoing past action; Simple Past emphasizes a completed past event.'
  },
  {
    slug:'past-perfect', name:'Past Perfect Tense', hindiName:'पूर्ण भूतकाल', category:'Past',
    definition:'Used for an action completed before another action or time in the past.', hindiDefinition:'भूतकाल की दो क्रियाओं में पहले पूरी हुई क्रिया के लिए उपयोग होता है.',
    purpose:'यह बताता है कि कौन-सी पुरानी क्रिया पहले हुई.',
    formulaAff:'Subject + had + V3', formulaNeg:'Subject + had + not + V3', formulaQ:'Had + Subject + V3?', formulaWh:'Wh-word + had + Subject + V3?',
    rules:[['Use had with all subjects.','सभी subjects के साथ had लगाएं।','I had left.','मैं चला गया था।'],['Use V3 after had.','had के बाद V3 लगाएं।','She had finished.','उसने पूरा कर लिया था।'],['The earlier past action usually uses Past Perfect.','पहले हुई पुरानी क्रिया में अक्सर Past Perfect लगाएं।','He had eaten before he came.','वह आने से पहले खा चुका था।'],['Use before, after and by the time.','before, after और by the time का उपयोग करें।','By the time we arrived, the movie had started.','हम पहुँचे तब तक फिल्म शुरू हो चुकी थी।']],
    structures:[['Affirmative','Subject + had + V3','We had eaten before the train arrived.','ट्रेन आने से पहले हम खा चुके थे।'],['Negative','Subject + had + not + V3','We had not eaten.','हमने नहीं खाया था।'],['Interrogative','Had + Subject + V3?','Had we eaten?','क्या हमने खा लिया था?'],['Negative Interrogative','Had + Subject + not + V3?','Had we not eaten?','क्या हमने नहीं खाया था?'],['WH Question','Wh-word + had + Subject + V3?','Why had we eaten early?','हमने जल्दी क्यों खा लिया था?']],
    table:[['All subjects','had','V3','They had completed it.']],
    timeExpressions:[['Before','पहले','Earlier action'],['After','बाद में','Later action'],['By the time','जब तक','Past deadline'],['Already','पहले ही','Earlier completion']],
    mistakes:[['I have left.','I had left.','Use had for a past-before-past action.','Past के पहले वाले काम में had लगाएं।'],['She had went.','She had gone.','Use V3 gone.','V3 gone लगाएं।'],['They had eat.','They had eaten.','Use V3 eaten.','V3 eaten लगाएं।'],['Did he had left?','Had he left?','Do not use did with had.','had के साथ did न लगाएं।'],['He had leaves.','He had left.','Use V3 leaves/left.','V3 left लगाएं।'],['I no had finished.','I had not finished.','Use had not.','had not लगाएं।'],['Had you went?','Had you gone?','Use V3 after had.','had के बाद V3 लगाएं।'],['He haved done.','He had done.','Had is the correct form.','had सही रूप है।'],['After I had arrived he left.','After I had arrived, he left.','Add a comma where appropriate.','जरूरत हो तो comma लगाएं।'],['By 2020 I have completed.','By 2020 I had completed.','Use Past Perfect for the past deadline.','Past deadline में Past Perfect लगाएं।']],
    comparison:'Past Perfect shows the earlier past action; Simple Past and Past Continuous show later or ongoing past actions.'
  },
  {
    slug:'past-perfect-continuous', name:'Past Perfect Continuous Tense', hindiName:'पूर्ण अपूर्ण भूतकाल', category:'Past',
    definition:'Used for a past action that continued for a period before another past event.', hindiDefinition:'दूसरी पुरानी क्रिया से पहले अवधि तक जारी रही क्रिया के लिए उपयोग होता है.',
    purpose:'यह पहले चल रही क्रिया की अवधि और निरंतरता पर जोर देता है.',
    formulaAff:'Subject + had + been + V-ing', formulaNeg:'Subject + had + not + been + V-ing', formulaQ:'Had + Subject + been + V-ing?', formulaWh:'Wh-word + had + Subject + been + V-ing?',
    rules:[['Use had been with all subjects.','सभी subjects के साथ had been लगाएं।','They had been waiting.','वे प्रतीक्षा करते रहे थे।'],['Use V-ing after been.','been के बाद V-ing लगाएं।','She had been studying.','वह पढ़ती रही थी।'],['Use for a period and since a starting time.','अवधि के लिए for और शुरुआत के लिए since लगाएं।','We had been walking for an hour.','हम एक घंटे से चल रहे थे।'],['Use it to show cause for a later past state.','बाद की पुरानी स्थिति के कारण के लिए इसका उपयोग करें।','He was tired because he had been running.','वह थका हुआ था क्योंकि दौड़ता रहा था।']],
    structures:[['Affirmative','Subject + had + been + V-ing','He had been working for three hours.','वह तीन घंटे से काम करता रहा था।'],['Negative','Subject + had + not + been + V-ing','He had not been working.','वह काम नहीं कर रहा था।'],['Interrogative','Had + Subject + been + V-ing?','Had he been working?','क्या वह काम करता रहा था?'],['Negative Interrogative','Had + Subject + not + been + V-ing?','Had he not been working?','क्या वह काम नहीं करता रहा था?'],['WH Question','Wh-word + had + Subject + been + V-ing?','How long had he been working?','वह कब से काम करता रहा था?']],
    table:[['All subjects','had been','V-ing','He had been studying.']],
    timeExpressions:[['For','तक','Duration'],['Since','के बाद से','Starting point'],['Before','पहले','Earlier relation'],['All morning','पूरी सुबह','Past duration']],
    mistakes:[['He had been work.','He had been working.','Use V-ing after been.','been के बाद V-ing लगाएं।'],['They had working.','They had been working.','Add been.','been लगाएं।'],['She have been waiting.','She had been waiting.','Use had in past-perfect contexts.','Past-perfect में had लगाएं।'],['Had he working?','Had he been working?','Add been.','been लगाएं।'],['I had not been studied.','I had not been studying.','Use V-ing.','V-ing लगाएं।'],['Since two hours she had been waiting.','She had been waiting for two hours.','Use for with a duration.','अवधि के लिए for लगाएं।'],['He did had been.','He had been working.','Do not use did.','did का उपयोग न करें।'],['Had she has been cooking?','Had she been cooking?','Use been, not has been.','has been की जगह been लगाएं।'],['For Monday they had been.','Since Monday they had been working.','Use since with a starting day.','शुरुआती दिन से पहले since लगाएं।'],['It had been rain.','It had been raining.','Use raining.','raining लगाएं।']],
    comparison:'Past Perfect Continuous stresses duration before a past event; Past Perfect stresses completion before that event.'
  },
  {
    slug:'simple-future', name:'Simple Future Tense', hindiName:'साधारण भविष्य काल', category:'Future',
    definition:'Used for predictions, decisions and future plans.', hindiDefinition:'भविष्यवाणी, अभी लिया गया निर्णय और भविष्य की योजना के लिए उपयोग होता है.',
    purpose:'यह बताता है कि भविष्य में क्या होगा या क्या किया जाएगा.',
    formulaAff:'Subject + will/shall + V1', formulaNeg:'Subject + will/shall + not + V1', formulaQ:'Will/Shall + Subject + V1?', formulaWh:'Wh-word + will/shall + Subject + V1?',
    rules:[['Use will with all subjects in modern English.','आधुनिक English में सभी subjects के साथ will लगाएं।','They will come.','वे आएंगे।'],['Shall is mainly used with I and we for formal offers or suggestions.','Shall मुख्यतः I/we के साथ औपचारिक प्रस्ताव या सुझाव में लगाएं।','Shall we begin?','क्या हम शुरू करें?'],['Use V1 after will/shall.','will/shall के बाद V1 लगाएं।','I will study.','मैं पढ़ूँगा।'],['Use tomorrow, next week and soon for future time.','Future समय के लिए tomorrow, next week और soon लगाएं।','I will call tomorrow.','मैं कल कॉल करूंगा।']],
    structures:[['Affirmative','Subject + will/shall + V1','She will travel tomorrow.','वह कल यात्रा करेगी।'],['Negative','Subject + will/shall + not + V1','She will not travel.','वह यात्रा नहीं करेगी।'],['Interrogative','Will/Shall + Subject + V1?','Will she travel?','क्या वह यात्रा करेगी?'],['Negative Interrogative','Will/Shall + Subject + not + V1?','Will she not travel?','क्या वह यात्रा नहीं करेगी?'],['WH Question','Wh-word + will/shall + Subject + V1?','Where will she travel?','वह कहाँ यात्रा करेगी?']],
    table:[['All subjects','will','V1','I will learn.'],['I/we (formal)','shall','V1','Shall we begin?']],
    timeExpressions:[['Tomorrow','कल','Next day'],['Next week','अगले सप्ताह','Following week'],['Soon','जल्द','Near future'],['In future','भविष्य में','Later time']],
    mistakes:[['She will goes.','She will go.','Use V1 after will.','will के बाद V1 लगाएं।'],['I will to study.','I will study.','Do not use to after will.','will के बाद to न लगाएं।'],['Will she goes?','Will she go?','Use V1 in a question.','Question में V1 लगाएं।'],['She don’t will come.','She will not come.','Use will not.','will not लगाएं।'],['He will not to come.','He will not come.','Do not use to after will not.','will not के बाद to न लगाएं।'],['Shall he go?','Will he go?','Modern questions use will with he.','आधुनिक English में he के साथ will लगाएं।'],['I will going.','I will go.','Use base verb.','Base verb लगाएं।'],['They will coming.','They will come.','Use V1.','V1 लगाएं।'],['Tomorrow I go.','Tomorrow I will go.','Add will for a future plan.','Future plan में will लगाएं।'],['We will be not.','We will not be.','Place not after will.','not को will के बाद रखें।']],
    comparison:'Simple Future states what will happen; Future Continuous states that an action will be in progress.'
  },
  {
    slug:'future-continuous', name:'Future Continuous Tense', hindiName:'भविष्य अपूर्ण काल', category:'Future',
    definition:'Used for an action that will be in progress at a specific future time.', hindiDefinition:'भविष्य में किसी निश्चित समय जारी रहने वाली क्रिया के लिए उपयोग होता है.',
    purpose:'यह भविष्य के एक समय पर चल रही क्रिया को दिखाता है.',
    formulaAff:'Subject + will + be + V-ing', formulaNeg:'Subject + will + not + be + V-ing', formulaQ:'Will + Subject + be + V-ing?', formulaWh:'Wh-word + will + Subject + be + V-ing?',
    rules:[['Use will be with all subjects.','सभी subjects के साथ will be लगाएं।','We will be traveling.','हम यात्रा कर रहे होंगे।'],['Use V-ing after be.','be के बाद V-ing लगाएं।','She will be studying.','वह पढ़ रही होगी।'],['Use at this time tomorrow or at 8 pm.','at this time tomorrow या at 8 pm लगाएं।','I will be sleeping at 10 pm.','मैं रात 10 बजे सो रहा होऊँगा।'],['Use while for a future ongoing action.','Future में जारी क्रिया के लिए while लगाएं।','I will be working while you arrive.','तुम पहुँचोगे तब मैं काम कर रहा होऊँगा।']],
    structures:[['Affirmative','Subject + will + be + V-ing','At 5 pm, I will be driving.','शाम 5 बजे मैं गाड़ी चला रहा होऊँगा।'],['Negative','Subject + will + not + be + V-ing','I will not be driving.','मैं गाड़ी नहीं चला रहा होऊँगा।'],['Interrogative','Will + Subject + be + V-ing?','Will you be driving?','क्या तुम गाड़ी चला रहे होगे?'],['Negative Interrogative','Will + Subject + not + be + V-ing?','Will you not be driving?','क्या तुम गाड़ी नहीं चला रहे होगे?'],['WH Question','Wh-word + will + Subject + be + V-ing?','What will you be doing at 5 pm?','शाम 5 बजे तुम क्या कर रहे होगे?']],
    table:[['All subjects','will be','V-ing','We will be studying.']],
    timeExpressions:[['At 9 am tomorrow','कल सुबह 9 बजे','Future exact time'],['This time tomorrow','कल इसी समय','Future moment'],['While','जबकि','Parallel future action'],['For a while','कुछ समय तक','Duration']],
    mistakes:[['I will be go.','I will be going.','Use V-ing after be.','be के बाद V-ing लगाएं।'],['She will going.','She will be going.','Add be.','be लगाएं।'],['They will not being.','They will not be working.','Use will not be + V-ing.','will not be + V-ing लगाएं।'],['Will you going?','Will you be going?','Add be.','be लगाएं।'],['I am will be working.','I will be working.','Do not use am.','am का उपयोग न करें।'],['He will are working.','He will be working.','Use be, not are.','are की जगह be लगाएं।'],['At tomorrow I will be.','Tomorrow at 8 pm I will be working.','Include V-ing.','V-ing लगाएं।'],['What you will be doing?','What will you be doing?','Put will after wh-word.','Wh-word के बाद will लगाएं।'],['She won’t be go.','She won’t be going.','Use V-ing.','V-ing लगाएं।'],['It will being rain.','It will be raining.','Use be + V-ing.','be + V-ing लगाएं।']],
    comparison:'Future Continuous shows an action in progress at a future time; Simple Future only states a future action.'
  },
  {
    slug:'future-perfect', name:'Future Perfect Tense', hindiName:'पूर्ण भविष्य काल', category:'Future',
    definition:'Used for an action that will be completed before a future time or event.', hindiDefinition:'भविष्य के निश्चित समय या घटना से पहले पूरा हो जाने वाले काम के लिए उपयोग होता है.',
    purpose:'यह future में पूरा होने की स्थिति और deadline पर जोर देता है.',
    formulaAff:'Subject + will + have + V3', formulaNeg:'Subject + will + not + have + V3', formulaQ:'Will + Subject + have + V3?', formulaWh:'Wh-word + will + Subject + have + V3?',
    rules:[['Use will have with all subjects.','सभी subjects के साथ will have लगाएं।','We will have finished.','हम पूरा कर चुके होंगे।'],['Use V3 after have.','have के बाद V3 लगाएं।','She will have left.','वह चली गई होगी।'],['Use by tomorrow or before 6 pm.','by tomorrow या before 6 pm लगाएं।','I will have finished by 6 pm.','मैं शाम 6 बजे तक पूरा कर चुका होऊँगा।'],['Use it for a completed result before a future point.','भविष्य के बिंदु से पहले पूरा परिणाम बताएं।','By next year, they will have graduated.','अगले साल तक वे स्नातक हो चुके होंगे।']],
    structures:[['Affirmative','Subject + will + have + V3','I will have submitted the report by Friday.','मैं शुक्रवार तक रिपोर्ट जमा कर चुका होऊँगा।'],['Negative','Subject + will + not + have + V3','I will not have submitted it.','मैं इसे जमा नहीं कर चुका होऊँगा।'],['Interrogative','Will + Subject + have + V3?','Will you have submitted it?','क्या तुम इसे जमा कर चुके होगे?'],['Negative Interrogative','Will + Subject + not + have + V3?','Will you not have submitted it?','क्या तुम इसे जमा नहीं कर चुके होगे?'],['WH Question','Wh-word + will + Subject + have + V3?','When will you have submitted it?','तुम कब तक इसे जमा कर चुके होगे?']],
    table:[['All subjects','will have','V3','They will have arrived.']],
    timeExpressions:[['By tomorrow','कल तक','Deadline'],['By next week','अगले सप्ताह तक','Future deadline'],['Before','पहले','Earlier future event'],['By the time','जब तक','Future relation']],
    mistakes:[['I will have went.','I will have gone.','Use V3 gone.','V3 gone लगाएं।'],['She will has finished.','She will have finished.','Use have after will.','will के बाद have लगाएं।'],['They will have finish.','They will have finished.','Use V3 finished.','V3 finished लगाएं।'],['Will have you come?','Will you have come?','Put subject after will.','will के बाद subject लगाएं।'],['By tomorrow I will finished.','By tomorrow I will have finished.','Add have.','have लगाएं।'],['He will not have went.','He will not have gone.','Use V3 gone.','V3 gone लगाएं।'],['I am will have done.','I will have done.','Do not add am.','am न लगाएं।'],['When you will have arrived?','When will you have arrived?','Put will before subject.','subject से पहले will लगाएं।'],['We will have been complete.','We will have completed.','Use V3 completed.','V3 completed लगाएं।'],['At tomorrow he will have.','By tomorrow he will have left.','Include a V3 verb.','V3 verb लगाएं।']],
    comparison:'Future Perfect emphasizes completion by a future deadline; Future Perfect Continuous emphasizes duration before that point.'
  },
  {
    slug:'future-perfect-continuous', name:'Future Perfect Continuous Tense', hindiName:'पूर्ण अपूर्ण भविष्य काल', category:'Future',
    definition:'Used for an action that will continue for a period up to a future time.', hindiDefinition:'भविष्य के निश्चित समय तक लंबे समय तक जारी रहने वाली क्रिया के लिए उपयोग होता है.',
    purpose:'यह भविष्य के बिंदु तक क्रिया की अवधि पर जोर देता है.',
    formulaAff:'Subject + will + have + been + V-ing', formulaNeg:'Subject + will + not + have + been + V-ing', formulaQ:'Will + Subject + have + been + V-ing?', formulaWh:'Wh-word + will + Subject + have + been + V-ing?',
    rules:[['Use will have been with all subjects.','सभी subjects के साथ will have been लगाएं।','They will have been working.','वे काम करते रहेंगे।'],['Use V-ing after been.','been के बाद V-ing लगाएं।','I will have been learning.','मैं सीखता रहूँगा।'],['Use for a duration and since a starting point.','अवधि के लिए for और शुरुआत के लिए since लगाएं।','By 2027, I will have been working for ten years.','2027 तक मैं दस साल से काम करता रहूँगा।'],['Use by the time or for future deadlines.','भविष्य की सीमा के लिए by the time या for लगाएं।','By next month, she will have been living here for two years.','अगले महीने तक वह यहाँ दो साल से रहती आएगी।']],
    structures:[['Affirmative','Subject + will + have + been + V-ing','By evening, I will have been working for six hours.','शाम तक मैं छह घंटे से काम करता आ रहा होऊँगा।'],['Negative','Subject + will + not + have + been + V-ing','I will not have been working.','मैं काम करता नहीं रह रहा होऊँगा।'],['Interrogative','Will + Subject + have + been + V-ing?','Will you have been working?','क्या तुम काम करते रहोगे?'],['Negative Interrogative','Will + Subject + not + have + been + V-ing?','Will you not have been working?','क्या तुम काम नहीं करते रहोगे?'],['WH Question','Wh-word + will + Subject + have + been + V-ing?','How long will you have been working?','तुम कब से काम करते आ रहे होगे?']],
    table:[['All subjects','will have been','V-ing','We will have been studying.']],
    timeExpressions:[['For','तक','Duration'],['Since','के बाद से','Starting point'],['By next year','अगले वर्ष तक','Future deadline'],['By the time','जब तक','Future relation']],
    mistakes:[['I will have been work.','I will have been working.','Use V-ing after been.','been के बाद V-ing लगाएं।'],['She will been working.','She will have been working.','Add have.','have लगाएं।'],['They will have working.','They will have been working.','Add been.','been लगाएं।'],['Will she have been work?','Will she have been working?','Use working.','working लगाएं।'],['I will not have being.','I will not have been working.','Use have been.','have been लगाएं।'],['He will have been went.','He will have been going.','Use V-ing.','V-ing लगाएं।'],['By Monday I have been working.','By Monday I will have been working.','Add will.','will लगाएं।'],['Will you been studying?','Will you have been studying?','Add have.','have लगाएं।'],['Since two years he will.','By 2027 he will have been living here for three years.','Include the complete future-perfect-continuous structure.','पूरा Future Perfect Continuous structure लगाएं।'],['It will have been rain.','It will have been raining.','Use raining.','raining लगाएं।']],
    comparison:'Future Perfect Continuous focuses on duration up to a future point; Future Perfect focuses on completion by that point.'
  }
];

export const examplesByTense = {};

const scenarios = [
  {s:'I',en:'the office',hi:'ऑफिस',base:'go',third:'goes',past:'went',pp:'gone',ing:'going',hiAction:'मैं हर दिन ऑफिस जाता हूँ'},
  {s:'She',en:'a new book',hi:'एक नई किताब',base:'read',third:'reads',past:'read',pp:'read',ing:'reading',hiAction:'वह नई किताब पढ़ती है'},
  {s:'We',en:'cricket',hi:'क्रिकेट',base:'play',third:'plays',past:'played',pp:'played',ing:'playing',hiAction:'हम क्रिकेट खेलते हैं'},
  {s:'He',en:'to the market',hi:'बाजार',base:'go',third:'goes',past:'went',pp:'gone',ing:'going',hiAction:'वह बाजार जाता है'},
  {s:'They',en:'their homework',hi:'अपना होमवर्क',base:'finish',third:'finishes',past:'finished',pp:'finished',ing:'finishing',hiAction:'वे अपना होमवर्क पूरा करते हैं'},
  {s:'You',en:'coffee',hi:'कॉफी',base:'drink',third:'drinks',past:'drank',pp:'drunk',ing:'drinking',hiAction:'आप कॉफी पीते हैं'},
  {s:'Rina',en:'at school',hi:'स्कूल में',base:'work',third:'works',past:'worked',pp:'worked',ing:'working',hiAction:'रीना स्कूल में पढ़ाती है'},
  {s:'Rahul',en:'the bus',hi:'बस',base:'take',third:'takes',past:'took',pp:'taken',ing:'taking',hiAction:'राहुल बस लेता है'},
  {s:'The children',en:'with their friends',hi:'अपने दोस्तों के साथ',base:'study',third:'studies',past:'studied',pp:'studied',ing:'studying',hiAction:'बच्चे अपने दोस्तों के साथ पढ़ते हैं'},
  {s:'It',en:'every morning',hi:'हर सुबह',base:'rain',third:'rains',past:'rained',pp:'rained',ing:'raining',hiAction:'सुबह बारिश होती है'}
];

function isPlural(subject) { return ['I','We','You','They','The children'].includes(subject); }
function helping(subject, present=false) { if (subject==='I') return present?'am':'was'; if (subject==='He'||subject==='She'||subject==='It'||subject==='Rina'||subject==='Rahul') return present?'is':'was'; return present?'are':'were'; }

function generateExamples(tense) {
  return scenarios.flatMap((x,i) => {
    let positive, negative, question, wh, daily;
    let positiveHi, negativeHi, questionHi, whHi, dailyHi;
    if (tense.slug==='simple-present') {
      const verb=isPlural(x.s)?x.base:x.third;
      positive=`${x.s} ${verb} ${x.en}.`; negative=`${x.s} ${isPlural(x.s)?'do':'does'} not ${x.base} ${x.en}.`; question=`${isPlural(x.s)?'Do':'Does'} ${x.s} ${x.base} ${x.en}?`; wh=`Where ${isPlural(x.s)?'do':'does'} ${x.s} ${x.base} ${x.en}?`; daily=`${x.s} usually ${verb} ${x.en}.`;
      positiveHi=`${x.hiAction}।`; negativeHi=`${x.s==='She'?'वह':'वे'} ${x.en==='कॉफी'?'कॉफी नहीं पीते':'इसके विपरीत नहीं करते'}।`; questionHi=`क्या ${x.hi.replace(/ाह/,'')} ${x.en==='कॉफी'?'कॉफी पीते हैं':'नियमित करते हैं'}?`; whHi=`यह ${x.hi} कहाँ होता है?`; dailyHi=`${x.hiAction}।`;
    } else if (tense.slug==='present-continuous') {
      const h=helping(x.s,true); positive=`${x.s} ${h} ${x.ing} ${x.en}.`; negative=`${x.s} ${h} not ${x.ing} ${x.en}.`; question=`${h} ${x.s} ${x.ing} ${x.en}?`; wh=`What ${h} ${x.s} ${x.ing}?`; daily=`Right now, ${x.s} ${h} ${x.ing} ${x.en}.`;
      positiveHi=`${x.hiAction} अभी जारी है।`; negativeHi=`${x.hiAction} अभी नहीं हो रहा है।`; questionHi=`क्या ${x.hiAction} अभी हो रहा है?`; whHi=`वे अभी क्या कर रहे हैं?`; dailyHi=`अभी ${x.hiAction}।`;
    } else if (tense.slug==='present-perfect') {
      const h=isPlural(x.s)||x.s==='I'?'have':'has'; positive=`${x.s} ${h} ${x.pp} ${x.en}.`; negative=`${x.s} ${h} not ${x.pp} ${x.en}.`; question=`${h} ${x.s} ${x.pp} ${x.en}?`; wh=`Where ${h} ${x.s} ${x.pp}?`; daily=`${x.s} ${h} just ${x.pp} ${x.en}.`;
      positiveHi=`${x.hiAction} का काम पूरा हो गया है।`; negativeHi=`${x.hiAction} का काम पूरा नहीं हुआ है।`; questionHi=`क्या ${x.hiAction} का काम पूरा हो गया है?`; whHi=`${x.hi} में क्या पूरा हुआ है?`; dailyHi=`अभी-अभी ${x.hiAction}।`;
    } else if (tense.slug==='present-perfect-continuous') {
      const h=isPlural(x.s)||x.s==='I'?'have':'has'; positive=`${x.s} ${h} been ${x.ing} ${x.en}.`; negative=`${x.s} ${h} not been ${x.ing} ${x.en}.`; question=`${h} ${x.s} been ${x.ing} ${x.en}?`; wh=`How long ${h} ${x.s} been ${x.ing}?`; daily=`${x.s} ${h} been ${x.ing} ${x.en} for a while.`;
      positiveHi=`${x.hiAction} करते आ रहे हैं।`; negativeHi=`${x.hiAction} करते नहीं आ रहे हैं।`; questionHi=`क्या ${x.hiAction} करते आ रहे हैं?`; whHi=`${x.hiAction} कब से करते आ रहे हैं?`; dailyHi=`कुछ समय से ${x.hiAction} करते आ रहे हैं।`;
    } else if (tense.slug==='simple-past') {
      positive=`${x.s} ${x.past} ${x.en} yesterday.`; negative=`${x.s} did not ${x.base} ${x.en} yesterday.`; question=`Did ${x.s} ${x.base} ${x.en} yesterday?`; wh=`Where did ${x.s} ${x.base} yesterday?`; daily=`Yesterday, ${x.s} ${x.past} ${x.en}.`;
      positiveHi=`कल ${x.hiAction}।`; negativeHi=`कल ${x.hiAction} नहीं किया।`; questionHi=`क्या कल ${x.hiAction}?`; whHi=`कल यह कहाँ किया गया?`; dailyHi=`कल ${x.hiAction}।`;
    } else if (tense.slug==='past-continuous') {
      const h=helping(x.s,false); positive=`${x.s} ${h} ${x.ing} ${x.en} yesterday evening.`; negative=`${x.s} ${h} not ${x.ing} ${x.en}.`; question=`${h} ${x.s} ${x.ing} ${x.en}?`; wh=`What ${h} ${x.s} ${x.ing}?`; daily=`At 8 pm, ${x.s} ${h} ${x.ing} ${x.en}.`;
      positiveHi=`कल शाम ${x.hiAction} रहे थे।`; negativeHi=`${x.hiAction} नहीं रहे थे।`; questionHi=`क्या ${x.hiAction} रहे थे?`; whHi=`वे उस समय क्या कर रहे थे?`; dailyHi=`रात 8 बजे ${x.hiAction} रहे थे।`;
    } else if (tense.slug==='past-perfect') {
      positive=`${x.s} had ${x.pp} ${x.en} before dinner.`; negative=`${x.s} had not ${x.pp} ${x.en}.`; question=`Had ${x.s} ${x.pp} ${x.en}?`; wh=`Where had ${x.s} ${x.pp}?`; daily=`Before dinner, ${x.s} had already ${x.pp} ${x.en}.`;
      positiveHi=`रात के खाने से पहले ${x.hiAction} चुके थे।`; negativeHi=`वह पहले पूरा नहीं हुआ था।`; questionHi=`क्या वह काम पहले पूरा हो चुका था?`; whHi=`वह पहले कहाँ पूरा हो चुका था?`; dailyHi=`खाने से पहले यह पहले ही हो चुका था।`;
    } else if (tense.slug==='past-perfect-continuous') {
      positive=`${x.s} had been ${x.ing} ${x.en} for two hours.`; negative=`${x.s} had not been ${x.ing} ${x.en}.`; question=`Had ${x.s} been ${x.ing} ${x.en}?`; wh=`How long had ${x.s} been ${x.ing}?`; daily=`Before noon, ${x.s} had been ${x.ing} ${x.en} for an hour.`;
      positiveHi=`वह दो घंटे से ${x.hi} में काम करता रहा था।`; negativeHi=`वह काम करता नहीं रहा था।`; questionHi=`क्या वह पहले काम करता रहा था?`; whHi=`वह कब से काम करता रहा था?`; dailyHi=`दोपहर से पहले वह एक घंटे से काम करता रहा था।`;
    } else if (tense.slug==='simple-future') {
      positive=`${x.s} will ${x.base} ${x.en} tomorrow.`; negative=`${x.s} will not ${x.base} ${x.en}.`; question=`Will ${x.s} ${x.base} ${x.en}?`; wh=`Where will ${x.s} ${x.base} tomorrow?`; daily=`Tomorrow, ${x.s} will ${x.base} ${x.en}.`;
      positiveHi=`कल ${x.hiAction}।`; negativeHi=`कल वह यह नहीं करेगा।`; questionHi=`क्या कल यह काम होगा?`; whHi=`कल यह कहाँ होगा?`; dailyHi=`कल ${x.hiAction}।`;
    } else if (tense.slug==='future-continuous') {
      positive=`${x.s} will be ${x.ing} ${x.en} at 8 pm tomorrow.`; negative=`${x.s} will not be ${x.ing} ${x.en}.`; question=`Will ${x.s} be ${x.ing} ${x.en}?`; wh=`What will ${x.s} be doing at 8 pm tomorrow?`; daily=`Tomorrow at 8 pm, ${x.s} will be ${x.ing} ${x.en}.`;
      positiveHi=`कल रात 8 बजे वह यह काम कर रहा होगा।`; negativeHi=`वह उस समय काम नहीं कर रहा होगा।`; questionHi=`क्या वह उस समय काम कर रहा होगा?`; whHi=`कल रात 8 बजे वह क्या कर रहा होगा?`; dailyHi=`कल रात 8 बजे यह जारी रहेगा।`;
    } else if (tense.slug==='future-perfect') {
      positive=`${x.s} will have ${x.pp} ${x.en} by Friday.`; negative=`${x.s} will not have ${x.pp} ${x.en}.`; question=`Will ${x.s} have ${x.pp} ${x.en}?`; wh=`When will ${x.s} have ${x.pp} ${x.en}?`; daily=`By Friday, ${x.s} will have ${x.pp} ${x.en}.`;
      positiveHi=`शुक्रवार तक यह काम पूरा कर चुका होगा।`; negativeHi=`शुक्रवार तक यह काम पूरा नहीं हुआ होगा।`; questionHi=`क्या वह शुक्रवार तक पूरा कर चुका होगा?`; whHi=`वह कब तक पूरा कर चुका होगा?`; dailyHi=`शुक्रवार तक यह पूरा हो चुका होगा।`;
    } else {
      positive=`${x.s} will have been ${x.ing} ${x.en} for two hours by evening.`; negative=`${x.s} will not have been ${x.ing} ${x.en}.`; question=`Will ${x.s} have been ${x.ing} ${x.en}?`; wh=`How long will ${x.s} have been ${x.ing}?`; daily=`By evening, ${x.s} will have been ${x.ing} ${x.en} for two hours.`;
      positiveHi=`शाम तक वह दो घंटे से यह काम करता आ रहा होगा।`; negativeHi=`वह उस समय यह काम करता नहीं रह रहा होगा।`; questionHi=`क्या वह दो घंटे से यह काम करता आ रहा होगा?`; whHi=`वह कब से यह काम करता आ रहा होगा?`; dailyHi=`शाम तक यह दो घंटे से जारी रहेगा।`;
    }
    return [
      {english:positive,hindi:positiveHi,type:'Affirmative'},
      {english:negative,hindi:negativeHi,type:'Negative'},
      {english:question,hindi:questionHi,type:'Interrogative'},
      {english:wh,hindi:whHi,type:'WH Question'},
      {english:daily,hindi:dailyHi,type:'Daily Conversation'}
    ];
  }).map((x,i)=>({...x,no:i+1}));
};

tenses.forEach(t=>{ examplesByTense[t.slug]=generateExamples(t); });
