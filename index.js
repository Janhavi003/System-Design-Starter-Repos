/**
 * LU32 — AI Integration Proof Slice (STARTER)
 * ------------------------------------------------------------
 * The AI SUGGESTS an incident severity. Your code CHECKS the answer.
 * If the answer is bad, a FALLBACK keeps things working.
 * The real severity only changes when a human APPROVES.
 *
 * Run it:  node index.js
 * No install, no API key. The "model" is a fake function below.
 */

// The data (your "database"). The AI must NOT change currentSeverity.
const incident = {
  id: 'INC-482',
  title: 'Checkout latency spike after deploy v18.4',
  currentSeverity: 'MEDIUM',
  service: 'payments',
  reporterEmail: 'oncall@acme.example',   // private — do NOT send to the model
  internalToken: 'tok_secret_do_not_send' // private — do NOT send to the model
};

const timeline = [
  'Deploy v18.4 completed for payments',
  'Error rate rising in payments-checkout',
  'Retry queue depth increasing'
];

const SEVERITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

// Change MODE to test: valid, badEnum, failed.
const MODE = 'valid';

function fakeModel() {
  if (MODE === 'failed') return null;
  if (MODE === 'badEnum') {
    return { suggestedSeverity: 'URGENT', reason: 'errors rising' };
  }
  return {
    suggestedSeverity: 'HIGH',
    reason: 'errors rising after v18.4'
  };
}

// TASK 1 — Model boundary: expose only safe, non-secret fields.
function buildContext() {
  return {
    title: incident.title,
    currentSeverity: incident.currentSeverity,
    service: incident.service,
    timeline: [...timeline]
  };
}

// TASK 2 — Validate before trusting model output.
function isValid(answer) {
  return Boolean(
    answer &&
    SEVERITIES.includes(answer.suggestedSeverity) &&
    typeof answer.reason === 'string' &&
    answer.reason.trim().length > 0
  );
}

// TASK 3 — Safe fallback for failure or invalid output.
function fallback() {
  return {
    status: 'MANUAL_REVIEW',
    message: 'AI suggestion could not be trusted. Please review the incident manually.'
  };
}

// Given workflow: AI suggests; validation gates trust; human approval changes real data.
function run() {
  console.log('Context sent to model:', buildContext());
  const answer = fakeModel();

  if (!answer || !isValid(answer)) {
    console.log('Result:', fallback());
    return;
  }

  console.log('AI suggests:', answer.suggestedSeverity, '(not applied yet)');
  console.log('Real severity is still:', incident.currentSeverity);

  // Explicit human approval — the only place the real value changes.
  incident.currentSeverity = answer.suggestedSeverity;
  console.log('After human approval:', incident.currentSeverity);
}

run();
