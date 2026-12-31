/* ==========================================================================
   the Homo Educandus Αγωγή life simulator — Game Logic
   ========================================================================== */

(() => {
  'use strict';

  // Full 15-question bank verbatim from user prompt
  const QUESTIONS = [
    {
      q: 'Σε ποια χρονολογία εκδηλώθηκε ο λοιμός της Αθήνας;',
      options: ['431 π.Χ.', '430 π.Χ.', '404 π.Χ.', '450 π.Χ.'],
      correct: 1 // Β
    },
    {
      q: 'Σε ποια περίοδο βρισκόταν η Αθήνα όταν ξέσπασε ο λοιμός;',
      options: [
        'Σε παρακμή',
        'Στην αρχή της δημοκρατίας',
        'Στο απόγειο της δύναμής της',
        'Μετά τον Πελοποννησιακό πόλεμο'
      ],
      correct: 2 // Γ
    },
    {
      q: 'Πού εμφανίστηκε αρχικά ο λοιμός, σύμφωνα με τον Θουκυδίδη;',
      options: [
        'Στην Ιταλία και τη Σικελία',
        'Στην Αίγυπτο και την Αιθιοπία',
        'Στη Μακεδονία',
        'Στην Πελοπόννησο'
      ],
      correct: 1 // Β
    },
    {
      q: 'Από ποιες περιοχές φέρεται να πέρασε στη συνέχεια;',
      options: [
        'Λιβύη και Περσική Αυτοκρατορία',
        'Ιταλία και Γαλατία',
        'Μακεδονία και Θράκη',
        'Κρήτη και Κύπρο'
      ],
      correct: 0 // Α
    },
    {
      q: 'Πώς πιθανώς μεταφέρθηκε η ασθένεια;',
      options: [
        'Με πολεμικά όπλα',
        'Μέσω εμπορικών συναλλαγών',
        'Μέσω στρατιωτικών ασκήσεων',
        'Από σεισμό'
      ],
      correct: 1 // Β
    },
    {
      q: 'Ποιους έπληξε πρώτα ο λοιμός;',
      options: [
        'Τους στρατιώτες',
        'Τους κατοίκους του λιμανιού',
        'Τους αγρότες',
        'Τους κατοίκους της υπαίθρου'
      ],
      correct: 1 // Β
    },
    {
      q: 'Τι πίστευαν αρχικά οι Αθηναίοι για την αιτία του λοιμού;',
      options: [
        'Ότι ήταν θεϊκή τιμωρία',
        'Ότι ήταν δηλητήριο που είχαν ρίξει οι Πελοποννήσιοι στις κρήνες',
        'Ότι προκλήθηκε από σεισμό',
        'Ότι ήταν αποτέλεσμα του πολέμου'
      ],
      correct: 1 // Β
    },
    {
      q: 'Πώς χαρακτηριζόταν η νόσος;',
      options: [
        'Ήπια και σταδιακή',
        'Αιφνίδια και εξαιρετικά σοβαρή',
        'Ακίνδυνη',
        'Χρόνια αλλά χωρίς συμπτώματα'
      ],
      correct: 1 // Β
    },
    {
      q: 'Ποιο από τα παρακάτω αναφερόταν στα συμπτώματα του λοιμού;',
      options: [
        'Υψηλός πυρετός και έντονος πονοκέφαλος',
        'Μόνο πόνος στα πόδια',
        'Μόνο απώλεια ακοής',
        'Μόνο πόνος στα δόντια'
      ],
      correct: 0 // Α
    },
    {
      q: 'Πόσοι Αθηναίοι αναφέρεται ότι πέθαναν;',
      options: ['10.000', '20.000', '30.000', '50.000'],
      correct: 2 // Γ
    },
    {
      q: 'Ποιος σημαντικός Αθηναίος πέθανε από τον λοιμό;',
      options: ['Σωκράτης', 'Περικλής', 'Πλάτων', 'Αριστοτέλης'],
      correct: 1 // Β
    },
    {
      q: 'Ποια ήταν η σχέση του Θουκυδίδη με τον λοιμό;',
      options: [
        'Δεν γνώριζε την ασθένεια',
        'Διαγνώστηκε και επέζησε',
        'Πέθανε πριν εμφανιστεί',
        'Δεν βρισκόταν στην Αθήνα'
      ],
      correct: 1 // Β
    },
    {
      q: 'Με βάση τον Θουκυδίδη, από τον λοιμό πλήττονταν και οι υγιείς άνθρωποι;',
      options: [
        'Ναι',
        'Όχι',
        'Μπορεί',
        'Το κράτησε μυστικό'
      ],
      correct: 0 // Α (Ναι)
    },
    {
      q: 'Ποιο από τα παρακάτω ΔΕΝ αναφέρεται ως σύμπτωμα στις σημειώσεις;',
      options: [
        'Ναυτία και έμετοι',
        'Δίψα και αϋπνία',
        'Έντονος πονοκέφαλος',
        'Απώλεια όρασης'
      ],
      correct: 3 // Δ
    },
    {
      q: 'Ποιο ήταν ένα από τα αποτελέσματα του λοιμού στην Αθήνα;',
      options: [
        'Ενίσχυση του πληθυσμού',
        'Αποδεκατισμός του πληθυσμού και αλλαγή της πορείας της ιστορίας',
        'Άμεση νίκη στον πόλεμο',
        'Οικονομική ανάπτυξη'
      ],
      correct: 1 // Β
    }
  ];

  const LETTERS = ['Α', 'Β', 'Γ', 'Δ'];
  const MAX_MISTAKES = 4;

  const CORRECT_QUIPS = [
    'Μπράβο! Σωστή απάντηση, φαίνεται πως πρόσεχες!',
    'Εξαιρετικά! Συνέχισε έτσι!',
    'Πολύ σωστά! Ο Θουκυδίδης θα ήταν περήφανος.',
    'Άψογα! Πάμε στην επόμενη ερώτηση.',
    'Σωστό! Βλέπω ότι μελέτησες καλά το βίντεο.'
  ];

  const MOOD_LABELS = [
    'Ήρεμος',
    'Επιφυλακτικός',
    'Λίγο θυμωμένος',
    'Έξαλλος!',
    'Καλεί γονείς!'
  ];

  // =========================================================================
  // Web Audio API Sound Synthesizer (Zero external files)
  // =========================================================================
  const SoundFX = (() => {
    let ctx = null;
    let muted = false;

    function ensureCtx() {
      if (muted) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    return {
      isMuted: () => muted,
      toggleMute: () => {
        muted = !muted;
        return muted;
      },
      footstep: (i) => {
        playTone(i % 2 === 0 ? 115 : 98, 0.07, 'triangle', 0.06);
      },
      correct: () => {
        playTone(523.25, 0.12, 'triangle', 0.12, 0);
        playTone(659.25, 0.14, 'triangle', 0.12, 0.09);
        playTone(783.99, 0.22, 'triangle', 0.13, 0.18);
      },
      wrong: (angerLevel) => {
        if (angerLevel <= 1) {
          playTone(280, 0.18, 'sawtooth', 0.08, 0);
          playTone(220, 0.24, 'sawtooth', 0.08, 0.14);
        } else if (angerLevel === 2) {
          playTone(230, 0.18, 'sawtooth', 0.11, 0);
          playTone(175, 0.28, 'sawtooth', 0.12, 0.14);
        } else {
          playTone(190, 0.16, 'sawtooth', 0.14, 0);
          playTone(145, 0.2, 'sawtooth', 0.14, 0.12);
          playTone(110, 0.35, 'sawtooth', 0.15, 0.26);
        }
      },
      phoneDial: () => {
        const freqs = [697, 770, 852, 941];
        for (let i = 0; i < 4; i++) {
          playTone(freqs[i % freqs.length], 0.09, 'sine', 0.09, i * 0.12);
        }
        // Ring-ring
        playTone(440, 0.35, 'sine', 0.09, 0.65);
        playTone(480, 0.35, 'sine', 0.09, 0.65);
        playTone(440, 0.35, 'sine', 0.09, 1.25);
        playTone(480, 0.35, 'sine', 0.09, 1.25);
      },
      victory: () => {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => {
          playTone(n, 0.24, 'triangle', 0.13, idx * 0.11);
        });
      }
    };
  })();

  // =========================================================================
  // DOM References
  // =========================================================================
  const screens = {
    intro: document.getElementById('intro-screen'),
    game: document.getElementById('game-screen'),
    phone: document.getElementById('phone-call-screen'),
    video: document.getElementById('video-screen'),
    result: document.getElementById('result-screen')
  };

  const els = {
    introProgressBar: document.getElementById('intro-progress-bar'),
    skipIntroBtn: document.getElementById('skip-intro-btn'),

    hudQuestionNum: document.getElementById('hud-question-num'),
    hudScore: document.getElementById('hud-score'),
    mistakePips: document.querySelectorAll('#mistake-pips .pip'),
    hudMoodText: document.getElementById('hud-mood-text'),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    soundOnIcon: document.getElementById('sound-on-icon'),
    soundOffIcon: document.getElementById('sound-off-icon'),

    classroomLayout: document.getElementById('classroom-layout'),
    stagePane: document.querySelector('.stage-pane'),
    speechBubble: document.getElementById('speech-bubble'),
    teacherSpeech: document.getElementById('teacher-speech'),
    teacherActor: document.getElementById('teacher-actor'),

    examIntroCard: document.getElementById('exam-intro-card'),
    startExamBtn: document.getElementById('start-exam-btn'),
    questionCard: document.getElementById('question-card'),
    questionProgressFill: document.getElementById('question-progress-fill'),
    questionCounter: document.getElementById('question-counter'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    feedbackBar: document.getElementById('feedback-bar'),
    feedbackText: document.getElementById('feedback-text'),
    nextQuestionBtn: document.getElementById('next-question-btn'),

    callTranscript: document.getElementById('call-transcript'),
    goToVideoBtn: document.getElementById('go-to-video-btn'),

    lessonVideo: document.getElementById('lesson-video'),
    videoErrorMsg: document.getElementById('video-error-msg'),
    retryFromVideoBtn: document.getElementById('retry-from-video-btn'),

    confettiCanvas: document.getElementById('confetti-canvas'),
    resultTitle: document.getElementById('result-title'),
    resultComment: document.getElementById('result-comment'),
    resultGrade: document.getElementById('result-grade'),
    resultCorrect: document.getElementById('result-correct'),
    resultMistakes: document.getElementById('result-mistakes'),
    playAgainBtn: document.getElementById('play-again-btn'),
    watchVideoAnywayBtn: document.getElementById('watch-video-anyway-btn')
  };

  // =========================================================================
  // Game State
  // =========================================================================
  const state = {
    currentQuestion: 0,
    score: 0,
    mistakes: 0,
    answered: false,
    introTimer: null,
    walkTimers: [],
    callTimers: [],
    introFinished: false
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      const isActive = key === name;
      el.classList.toggle('active', isActive);
      el.setAttribute('aria-hidden', String(!isActive));
    });
  }

  function clearTimers(list) {
    while (list.length) {
      clearTimeout(list.pop());
    }
  }

  // =========================================================================
  // 1. Intro Sequence
  // =========================================================================
  function startIntro() {
    state.introFinished = false;
    showScreen('intro');
  }

  function finishIntro() {
    if (state.introFinished) return;
    state.introFinished = true;
    clearTimeout(state.introTimer);
    startClassroomEntrance();
  }

  // =========================================================================
  // 2. Classroom & Cartoon Teacher Walking In
  // =========================================================================
  function resetExamState() {
    state.currentQuestion = 0;
    state.score = 0;
    state.mistakes = 0;
    state.answered = false;
    clearTimers(state.walkTimers);
    clearTimers(state.callTimers);

    els.lessonVideo.pause();
    els.lessonVideo.currentTime = 0;

    updateHud();
    setTeacherAnger(0);
    els.questionCard.classList.add('hidden');
    els.examIntroCard.classList.add('hidden');
    els.speechBubble.classList.remove('angry');
  }

  function startClassroomEntrance() {
    resetExamState();
    showScreen('game');

    // Position teacher off-screen left and start walking
    els.teacherActor.classList.add('entering');
    els.teacherActor.classList.remove('walking');
    setSpeech('Έρχεται ο καθηγητής... ετοιμάσου για εξέταση!');

    // Kick off walk-in on next frame
    state.walkTimers.push(
      setTimeout(() => {
        els.teacherActor.classList.add('walking');
        els.teacherActor.classList.remove('entering');

        // Rhythmic footstep taps during the 2.1s walk
        for (let i = 0; i < 6; i++) {
          state.walkTimers.push(
            setTimeout(() => SoundFX.footstep(i), i * 330)
          );
        }
      }, 120)
    );

    // Teacher arrives at desk
    state.walkTimers.push(
      setTimeout(() => {
        els.teacherActor.classList.remove('walking');
        setSpeech('Καλημέρα! Κλείστε τα βιβλία. Σήμερα σε εξετάζω στον Λοιμό των Αθηνών. Ελπίζω να είδες το βίντεο!');
        els.examIntroCard.classList.remove('hidden');
      }, 2250)
    );
  }

  // =========================================================================
  // 3. HUD & Teacher Expression Helpers
  // =========================================================================
  function setSpeech(text, isAngry = false) {
    els.teacherSpeech.textContent = text;
    els.speechBubble.classList.toggle('angry', isAngry);
  }

  function setTeacherAnger(level) {
    const clamped = Math.max(0, Math.min(4, level));
    els.teacherActor.setAttribute('data-anger', String(clamped));

    els.stagePane.classList.remove('tense-2', 'tense-3', 'tense-4');
    if (clamped >= 2) {
      els.stagePane.classList.add(`tense-${clamped}`);
    }

    els.hudMoodText.textContent = MOOD_LABELS[clamped];
    els.hudMoodText.className = `hud-mood-text mood-${clamped}`;
  }

  function updateHud() {
    const displayQ = Math.min(state.currentQuestion + 1, QUESTIONS.length);
    els.hudQuestionNum.textContent = `${displayQ} / ${QUESTIONS.length}`;
    els.hudScore.textContent = String(state.score);

    els.mistakePips.forEach((pip, idx) => {
      pip.classList.toggle('filled', idx < state.mistakes);
    });

    const pipsContainer = document.getElementById('mistake-pips');
    if (pipsContainer) {
      pipsContainer.setAttribute('aria-label', `Λάθη: ${state.mistakes} από ${MAX_MISTAKES}`);
    }
  }

  function triggerShake() {
    els.classroomLayout.classList.remove('screen-shake');
    void els.classroomLayout.offsetWidth;
    els.classroomLayout.classList.add('screen-shake');
  }

  function triggerHappyNod() {
    els.teacherActor.classList.remove('happy-nod');
    void els.teacherActor.offsetWidth;
    els.teacherActor.classList.add('happy-nod');
  }

  // =========================================================================
  // 4. Multiple-Choice Question Flow
  // =========================================================================
  function startExam() {
    els.examIntroCard.classList.add('hidden');
    els.questionCard.classList.remove('hidden');
    renderQuestion();
  }

  function renderQuestion() {
    state.answered = false;
    const item = QUESTIONS[state.currentQuestion];
    const qNum = state.currentQuestion + 1;

    updateHud();
    els.questionCounter.textContent = `Ερώτηση ${qNum} από ${QUESTIONS.length}`;
    els.questionProgressFill.style.width = `${(state.currentQuestion / QUESTIONS.length) * 100}%`;
    els.questionText.textContent = item.q;

    els.feedbackBar.classList.add('hidden');
    els.optionsGrid.innerHTML = '';

    item.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(idx);

      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = LETTERS[idx];

      const textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = optText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener('click', () => handleAnswer(idx));
      els.optionsGrid.appendChild(btn);
    });

    // Teacher prompt based on current anger state
    if (state.mistakes === 0) {
      setSpeech(`Ερώτηση ${qNum}: Για να ακούσω την απάντησή σου!`);
    } else if (state.mistakes === 1) {
      setSpeech(`Ερώτηση ${qNum}. Σκέψου καλά πριν απαντήσεις.`);
    } else if (state.mistakes === 2) {
      setSpeech(`Ερώτηση ${qNum}! Πρόσεχε πολύ, έχω αρχίσει να εκνευρίζομαι...`, true);
    } else if (state.mistakes === 3) {
      setSpeech(`Ερώτηση ${qNum}!! Ένα ακόμα λάθος και παίρνω τηλέφωνο τους γονείς σου!`, true);
    }
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;

    const item = QUESTIONS[state.currentQuestion];
    const isCorrect = selectedIndex === item.correct;
    const buttons = els.optionsGrid.querySelectorAll('.option-btn');

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correct) {
        btn.classList.add('correct');
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add('wrong');
      } else {
        btn.classList.add('dimmed');
      }
    });

    if (isCorrect) {
      state.score += 1;
      updateHud();
      SoundFX.correct();
      triggerHappyNod();

      const quip = CORRECT_QUIPS[state.currentQuestion % CORRECT_QUIPS.length];
      setSpeech(quip, false);
      els.feedbackText.textContent = `Σωστό! (${LETTERS[item.correct]}. ${item.options[item.correct]})`;
      els.feedbackText.className = 'feedback-text is-correct';
      els.nextQuestionBtn.textContent =
        state.currentQuestion === QUESTIONS.length - 1 ? 'Δες τον Βαθμό σου' : 'Επόμενη Ερώτηση';
      els.feedbackBar.classList.remove('hidden');
      return;
    }

    // Wrong answer
    state.mistakes += 1;
    updateHud();
    setTeacherAnger(state.mistakes);
    SoundFX.wrong(state.mistakes);

    els.feedbackText.textContent = `Λάθος! Σωστή απάντηση: ${LETTERS[item.correct]}. ${item.options[item.correct]}`;
    els.feedbackText.className = 'feedback-text is-wrong';

    if (state.mistakes === 1) {
      setSpeech('Χμμ, λάθος! Δεν πειράζει, πρόσεξε περισσότερο στην επόμενη ερώτηση.', false);
      els.nextQuestionBtn.textContent =
        state.currentQuestion === QUESTIONS.length - 1 ? 'Δες τον Βαθμό σου' : 'Επόμενη Ερώτηση';
      els.feedbackBar.classList.remove('hidden');
    } else if (state.mistakes === 2) {
      triggerShake();
      setSpeech('Δεύτερο λάθος! Αρχίζω να χάνω την ψυχραιμία μου... Δεν είδες το βίντεο;', true);
      els.nextQuestionBtn.textContent =
        state.currentQuestion === QUESTIONS.length - 1 ? 'Δες τον Βαθμό σου' : 'Επόμενη Ερώτηση';
      els.feedbackBar.classList.remove('hidden');
    } else if (state.mistakes === 3) {
      triggerShake();
      setSpeech('ΤΡΙΤΟ ΛΑΘΟΣ!! Απαράδεκτο! Είμαι έξαλλος! Ένα ακόμα λάθος και καλώ τους γονείς σου!', true);
      els.nextQuestionBtn.textContent =
        state.currentQuestion === QUESTIONS.length - 1 ? 'Δες τον Βαθμό σου' : 'Επόμενη Ερώτηση';
      els.feedbackBar.classList.remove('hidden');
    } else if (state.mistakes >= MAX_MISTAKES) {
      triggerShake();
      setSpeech('ΤΕΛΟΣ!! ΤΕΣΣΕΡΑ ΛΑΘΗ! Παίρνω ΑΜΕΣΩΣ τηλέφωνο τους γονείς σου!', true);
      // Short dramatic pause so the player sees the teacher pull out his phone, then show call overlay
      state.callTimers.push(
        setTimeout(() => {
          startParentsPhoneCall();
        }, 1200)
      );
    }
  }

  function advanceQuestion() {
    if (state.currentQuestion >= QUESTIONS.length - 1) {
      showResultScreen();
      return;
    }
    state.currentQuestion += 1;
    renderQuestion();
  }

  // =========================================================================
  // 5. Parents Phone Call Sequence (4th Mistake)
  // =========================================================================
  function startParentsPhoneCall() {
    clearTimers(state.callTimers);
    els.callTranscript.innerHTML = '';
    els.goToVideoBtn.classList.add('hidden');
    screens.phone.classList.add('active');
    screens.phone.setAttribute('aria-hidden', 'false');

    SoundFX.phoneDial();

    const dialogue = [
      {
        who: 'teacher-line',
        text: 'Καθηγητής: «Καλησπέρα σας! Από το Homo Educandus Αγωγή τηλεφωνώ...»',
        delay: 650
      },
      {
        who: 'teacher-line',
        text: 'Καθηγητής: «Εξέτασα το παιδί σας στον Λοιμό των Αθηνών και έκανε 4 λάθη! Δεν πρόσεξε καθόλου το βίντεο!»',
        delay: 2200
      },
      {
        who: 'parent-line',
        text: 'Γονείς: «Ωχ, κύριε καθηγητά! Συγγνώμη, θα το κανονίσουμε αμέσως!»',
        delay: 3900
      },
      {
        who: 'teacher-line',
        text: 'Καθηγητής: «Το στέλνω ΤΩΡΑ να ξαναπαρακολουθήσει το βίντεο από την αρχή και μετά θα ξαναεξεταστεί!»',
        delay: 5300
      }
    ];

    dialogue.forEach((line) => {
      state.callTimers.push(
        setTimeout(() => {
          const p = document.createElement('p');
          p.className = `call-line ${line.who}`;
          p.textContent = line.text;
          els.callTranscript.appendChild(p);
        }, line.delay)
      );
    });

    state.callTimers.push(
      setTimeout(() => {
        els.goToVideoBtn.classList.remove('hidden');
      }, 6100)
    );
  }

  // =========================================================================
  // 6. Video Re-watch Screen
  // =========================================================================
  function openVideoScreen() {
    clearTimers(state.callTimers);
    els.videoErrorMsg.classList.add('hidden');
    showScreen('video');
    els.lessonVideo.currentTime = 0;
    els.lessonVideo.play().catch(() => {
      // Autoplay might be blocked by browser policy; user can press play manually
    });
  }

  // =========================================================================
  // 7. Victory / Result Screen
  // =========================================================================
  function showResultScreen() {
    els.questionProgressFill.style.width = '100%';
    const gradeOutOf20 = Math.round((state.score / QUESTIONS.length) * 20);

    els.resultGrade.textContent = `${gradeOutOf20} / 20`;
    els.resultCorrect.textContent = `${state.score} / ${QUESTIONS.length}`;
    els.resultMistakes.textContent = String(state.mistakes);

    if (state.mistakes === 0) {
      els.resultTitle.textContent = 'Άριστα! Πέρασε με 20!';
      els.resultComment.textContent =
        '«Εξαιρετική επίδοση! Δεν έκανες ούτε ένα λάθος. Συγχαρητήρια, άξιος μαθητής του Homo Educandus Αγωγή!»';
    } else if (state.mistakes === 1) {
      els.resultTitle.textContent = 'Μπράβο! Πολύ Καλή Εξέταση!';
      els.resultComment.textContent =
        '«Πολύ καλά τα πήγες! Μόνο ένα μικρό λαθάκι, αλλά έδειξες ότι πρόσεξες το βίντεο.»';
    } else if (state.mistakes === 2) {
      els.resultTitle.textContent = 'Πέρασες την Εξέταση!';
      els.resultComment.textContent =
        '«Πέρασες, αν και με έβγαλες λίγο από τα ρούχα μου με εκείνα τα 2 λάθη. Την επόμενη φορά ακόμα καλύτερα!»';
    } else {
      els.resultTitle.textContent = 'Πέρασες... στο παρά πέντε!';
      els.resultComment.textContent =
        '«Είχα ήδη το τηλέφωνο των γονιών σου στο χέρι! Τη γλίτωσες οριακά με 3 λάθη!»';
    }

    showScreen('result');
    SoundFX.victory();
    launchConfetti();
  }

  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#d9a83e', '#1e7e4f', '#1e4e79', '#e55039', '#f8f2e1'];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 2.5,
      vy: 2.2 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      if (!screens.result.classList.contains('active') || frame > 210) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  els.skipIntroBtn.addEventListener('click', finishIntro);
  els.startExamBtn.addEventListener('click', startExam);
  els.nextQuestionBtn.addEventListener('click', advanceQuestion);
  els.goToVideoBtn.addEventListener('click', openVideoScreen);

  els.retryFromVideoBtn.addEventListener('click', () => {
    startClassroomEntrance();
  });

  els.playAgainBtn.addEventListener('click', () => {
    startClassroomEntrance();
  });

  els.watchVideoAnywayBtn.addEventListener('click', openVideoScreen);

  els.lessonVideo.addEventListener('error', () => {
    els.videoErrorMsg.classList.remove('hidden');
  });

  els.soundToggleBtn.addEventListener('click', () => {
    const isMuted = SoundFX.toggleMute();
    els.soundOnIcon.classList.toggle('hidden', isMuted);
    els.soundOffIcon.classList.toggle('hidden', !isMuted);
    els.soundToggleBtn.setAttribute('aria-label', isMuted ? 'Ήχος σε σίγαση' : 'Ήχος ενεργός');
  });

  // Keyboard shortcuts (1-4 for options, Enter/Space for next)
  document.addEventListener('keydown', (e) => {
    if (screens.intro.classList.contains('active')) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishIntro();
      }
      return;
    }

    if (!screens.game.classList.contains('active')) return;

    if (!els.examIntroCard.classList.contains('hidden')) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startExam();
      }
      return;
    }

    if (!state.answered) {
      const keyMap = {
        '1': 0, '2': 1, '3': 2, '4': 3,
        'a': 0, 'b': 1, 'c': 2, 'd': 3,
        'α': 0, 'β': 1, 'γ': 2, 'δ': 3
      };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined) {
        handleAnswer(idx);
      }
    } else if (!els.feedbackBar.classList.contains('hidden')) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advanceQuestion();
      }
    }
  });

  // Boot the game!
  startIntro();
})();
