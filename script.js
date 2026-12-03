'use strict';
const $ = (id) => document.getElementById(id);
const passwordInput = $('passwordInput');
const commonPasswords = new Set(['password','password123','123456','123456789','qwerty','qwerty123','admin','letmein','welcome','iloveyou','abc123','111111']);
const sequences = ['abcdefghijklmnopqrstuvwxyz','0123456789','qwertyuiop','asdfghjkl','zxcvbnm'];
function hasObviousPattern(value) {
  const lower = value.toLowerCase();
  if (commonPasswords.has(lower)) return true;
  if (/(.)\1{2,}/.test(lower)) return true;
  for (const seq of sequences) {
    for (let i=0;i<=seq.length-3;i++) {
      const part=seq.slice(i,i+3);
      if (lower.includes(part) || lower.includes([...part].reverse().join(''))) return true;
    }
  }
  return false;
}
function analyse(value) {
  const checks = {
    length: value.length >= 12,
    upper: /[A-Z]/.test(value),
    lower: /[a-z]/.test(value),
    number: /\d/.test(value),
    symbol: /[^A-Za-z0-9]/.test(value),
    variety: value.length > 0 && !hasObviousPattern(value)
  };
  const passed = Object.values(checks).filter(Boolean).length;
  let score = Math.round((passed / 6) * 100);
  if (value.length >= 16 && passed >= 5) score = Math.min(100, score + 8);
  if (hasObviousPattern(value)) score = Math.min(score, 35);
  if (!value) score = 0;
  let label = 'Very weak', color = '#d95364';
  if (!value) { label='Not analysed'; color='#cbd2df'; }
  else if (score >= 85) { label='Strong'; color='#16875b'; }
  else if (score >= 65) { label='Good'; color='#399a78'; }
  else if (score >= 40) { label='Fair'; color='#d18b32'; }
  return {checks,score,label,color};
}
function renderAnalysis() {
  const value = passwordInput.value;
  const result = analyse(value);
  $('strengthLabel').textContent = result.label;
  $('strengthLabel').style.color = result.color;
  $('scoreLabel').textContent = value ? `${result.score}/100` : '—';
  $('strengthBar').style.width = `${result.score}%`;
  $('strengthBar').style.background = result.color;
  $('strengthMeter').setAttribute('aria-valuenow', String(result.score));
  document.querySelectorAll('[data-check]').forEach((item) => {
    const passed = result.checks[item.dataset.check];
    item.classList.toggle('pass', Boolean(passed));
    item.querySelector('.check-symbol').textContent = passed ? '✓' : '○';
  });
  const feedback = $('feedback');
  if (!value) feedback.textContent = 'Enter a password to see tailored recommendations.';
  else {
    const missing = Object.entries(result.checks).filter(([,ok])=>!ok).map(([key])=>({length:'use at least 12 characters',upper:'add an uppercase letter',lower:'add a lowercase letter',number:'include a number',symbol:'include a special character',variety:'avoid common words, repeated characters and sequences'}[key]));
    feedback.textContent = missing.length ? `Suggestions: ${missing.join('; ')}.` : 'Good work. Use this password for only one account and keep it in a password manager.';
    if (commonPasswords.has(value.toLowerCase())) feedback.textContent = 'This is a commonly used password. Replace it with a unique, randomly generated password.';
  }
}
passwordInput.addEventListener('input', renderAnalysis);
$('togglePassword').addEventListener('click', () => {
  const show = passwordInput.type === 'password';
  passwordInput.type = show ? 'text' : 'password';
  $('togglePassword').textContent = show ? 'Hide' : 'Show';
  $('togglePassword').setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});
$('lengthRange').addEventListener('input', (event) => $('lengthValue').textContent = event.target.value);
function secureIndex(max) {
  const range = 256 - (256 % max);
  const bytes = new Uint8Array(1);
  let value;
  do { window.crypto.getRandomValues(bytes); value = bytes[0]; } while (value >= range);
  return value % max;
}
function shuffle(items) {
  for (let i=items.length-1;i>0;i--) { const j=secureIndex(i+1); [items[i],items[j]]=[items[j],items[i]]; }
  return items;
}
function generatePassword() {
  const groups=[];
  if ($('includeUpper').checked) groups.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  if ($('includeLower').checked) groups.push('abcdefghijklmnopqrstuvwxyz');
  if ($('includeNumbers').checked) groups.push('0123456789');
  if ($('includeSymbols').checked) groups.push('!@#$%^&*()-_=+[]{}?');
  if (!groups.length) { $('copyStatus').textContent='Select at least one character set.'; return; }
  const length=Number($('lengthRange').value);
  if (groups.length > length) { $('copyStatus').textContent='Choose a longer password length for the selected character sets.'; return; }
  const chars=groups.map(group=>group[secureIndex(group.length)]);
  const all=groups.join('');
  while(chars.length<length) chars.push(all[secureIndex(all.length)]);
  $('generatedPassword').value=shuffle(chars).join('');
  $('copyStatus').textContent='Generated locally with the Web Crypto API. Copy it and save it in a password manager.';
}
$('generateButton').addEventListener('click', generatePassword);
$('copyButton').addEventListener('click', async () => {
  const value=$('generatedPassword').value;
  if (!value) { $('copyStatus').textContent='Generate a password first.'; return; }
  try { await navigator.clipboard.writeText(value); $('copyStatus').textContent='Copied to clipboard. Remember to save it securely.'; }
  catch { $('generatedPassword').select(); $('copyStatus').textContent='Clipboard access was blocked. Select and copy the password manually.'; }
});
renderAnalysis();
generatePassword();
