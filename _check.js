
  const STORAGE_KEY = 'fermat_estado';

  // ---- Banco de 25 ejercicios ----
  const bank = [
    {p:5, a:2, n:4,  ans:1,  note:"n = p−1, aplicación directa: 2^4 ≡ 1 (mod 5)."},
    {p:7, a:3, n:6,  ans:1,  note:"n = p−1, aplicación directa: 3^6 ≡ 1 (mod 7)."},
    {p:11,a:2, n:10, ans:1,  note:"n = p−1, aplicación directa: 2^10 ≡ 1 (mod 11)."},
    {p:13,a:5, n:12, ans:1,  note:"n = p−1, aplicación directa: 5^12 ≡ 1 (mod 13)."},
    {p:7, a:3, n:8,  ans:2,  note:"3^6≡1, así que 3^8 = 3^6·3^2 ≡ 3^2 = 9 ≡ 2 (mod 7)."},
    {p:11,a:2, n:12, ans:4,  note:"2^10≡1, así que 2^12 = 2^10·2^2 ≡ 4 (mod 11)."},
    {p:13,a:2, n:15, ans:8,  note:"2^12≡1, así que 2^15 = 2^12·2^3 ≡ 8 (mod 13)."},
    {p:5, a:3, n:7,  ans:2,  note:"3^4≡1, así que 3^7 = 3^4·3^3 ≡ 27 ≡ 2 (mod 5)."},
    {p:17,a:2, n:16, ans:1,  note:"n = p−1, aplicación directa: 2^16 ≡ 1 (mod 17)."},
    {p:17,a:3, n:20, ans:13, note:"3^16≡1, así que 3^20 = 3^16·3^4 ≡ 81 ≡ 13 (mod 17)."},
    {p:19,a:2, n:18, ans:1,  note:"n = p−1, aplicación directa: 2^18 ≡ 1 (mod 19)."},
    {p:19,a:5, n:20, ans:6,  note:"5^18≡1, así que 5^20 = 5^18·5^2 ≡ 25 ≡ 6 (mod 19)."},
    {p:23,a:2, n:22, ans:1,  note:"n = p−1, aplicación directa: 2^22 ≡ 1 (mod 23)."},
    {p:7, a:4, n:6,  ans:1,  note:"n = p−1, aplicación directa: 4^6 ≡ 1 (mod 7)."},
    {p:7, a:4, n:9,  ans:1,  note:"El orden de 4 mod 7 es 3, y 9 es múltiplo de 3, así que 4^9 ≡ 1 (mod 7)."},
    {p:11,a:3, n:10, ans:1,  note:"n = p−1, aplicación directa: 3^10 ≡ 1 (mod 11)."},
    {p:11,a:3, n:13, ans:5,  note:"3^10≡1, así que 3^13 = 3^10·3^3 ≡ 27 ≡ 5 (mod 11)."},
    {p:13,a:4, n:12, ans:1,  note:"n = p−1, aplicación directa: 4^12 ≡ 1 (mod 13)."},
    {p:13,a:4, n:14, ans:3,  note:"4^12≡1, así que 4^14 = 4^12·4^2 ≡ 16 ≡ 3 (mod 13)."},
    {p:5, a:4, n:4,  ans:1,  note:"n = p−1, aplicación directa: 4^4 ≡ 1 (mod 5)."},
    {p:5, a:4, n:7,  ans:4,  note:"4^4≡1, así que 4^7 = 4^4·4^3 ≡ 64 ≡ 4 (mod 5)."},
    {p:23,a:5, n:22, ans:1,  note:"n = p−1, aplicación directa: 5^22 ≡ 1 (mod 23)."},
    {p:29,a:2, n:28, ans:1,  note:"n = p−1, aplicación directa: 2^28 ≡ 1 (mod 29)."},
    {p:29,a:3, n:30, ans:9,  note:"3^28≡1, así que 3^30 = 3^28·3^2 ≡ 9 (mod 29)."},
    {p:31,a:2, n:30, ans:1,  note:"n = p−1, aplicación directa: 2^30 ≡ 1 (mod 31)."}
  ];

  let order = [];
  let idx = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let answered = false;
  let state = {xp:0, bestStreak:0, streak:0, fontStep:0};

  function loadState(){
    try{
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if(s) state = Object.assign(state, s);
    }catch(e){}
    applyFont();
  }
  function saveState(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify({xp:state.xp, bestStreak:state.bestStreak, fontStep:state.fontStep}));
  }

  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function changeFont(dir){
    if(dir===0){ state.fontStep = 0; }
    else{ state.fontStep = Math.max(-2, Math.min(4, state.fontStep + dir)); }
    applyFont();
    saveState();
  }
  function applyFont(){
    const base = 16;
    const size = base + state.fontStep*2;
    document.documentElement.style.setProperty('--fs', size+'px');
  }

  function updateStatbar(){
    document.getElementById('xpVal').textContent = state.xp;
    document.getElementById('streakVal').textContent = state.streak;
    document.getElementById('livesVal').textContent = '❤️'.repeat(0) || lives;
    document.getElementById('livesVal').textContent = lives;
    document.getElementById('progressVal').textContent = Math.min(idx+1, order.length) + '/' + order.length;
  }

  let lives = 3;

  function startRound(){
    order = shuffle(bank);
    idx = 0;
    correctCount = 0;
    wrongCount = 0;
    lives = 3;
    state.streak = 0;
    document.getElementById('finalCard').style.display = 'none';
    document.getElementById('exerciseCard').style.display = 'block';
    updateStatbar();
    showExercise();
  }

  function showExercise(){
    answered = false;
    const ex = order[idx];
    document.getElementById('progressLine').textContent = 'Ejercicio ' + (idx+1) + '/' + order.length;
    document.getElementById('questionText').textContent = 'Calcula ' + ex.a + '^' + ex.n + ' mod ' + ex.p + ' usando el Pequeño Teorema de Fermat.';
    document.getElementById('hintText').textContent = 'p = ' + ex.p + ' es primo. p − 1 = ' + (ex.p-1) + '.';
    const input = document.getElementById('answerInput');
    input.value = '';
    input.disabled = false;
    document.getElementById('checkBtn').style.display = 'block';
    document.getElementById('nextBtn').style.display = 'none';
    const fb = document.getElementById('feedbackBox');
    fb.className = 'feedback';
    fb.textContent = '';
    updateStatbar();
    input.focus();
  }

  function checkAnswer(){
    if(answered) return;
    const input = document.getElementById('answerInput');
    const val = parseInt(input.value, 10);
    const ex = order[idx];
    const fb = document.getElementById('feedbackBox');
    answered = true;
    input.disabled = true;
    document.getElementById('checkBtn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'block';

    if(val === ex.ans){
      correctCount++;
      state.streak++;
      state.xp += 10 + Math.min(state.streak, 10);
      if(state.streak > state.bestStreak) state.bestStreak = state.streak;
      fb.className = 'feedback ok';
      fb.innerHTML = '✅ Correcto.<div class="explain">' + ex.note + '</div>';
    }else{
      wrongCount++;
      state.streak = 0;
      lives = Math.max(0, lives-1);
      fb.className = 'feedback bad';
      fb.innerHTML = '❌ Incorrecto. La respuesta correcta es ' + ex.ans + '.<div class="explain">' + ex.note + '</div>';
    }
    saveState();
    updateStatbar();
  }

  function nextExercise(){
    idx++;
    if(idx >= order.length || lives <= 0){
      finishRound();
    }else{
      showExercise();
    }
  }

  function finishRound(){
    document.getElementById('exerciseCard').style.display = 'none';
    document.getElementById('finalCard').style.display = 'block';
    document.getElementById('finalCorrect').textContent = correctCount;
    document.getElementById('finalWrong').textContent = wrongCount;
    document.getElementById('finalXP').textContent = state.xp;
    document.getElementById('finalStreak').textContent = state.bestStreak;
  }

  function restart(){
    startRound();
  }

  loadState();
  startRound();
