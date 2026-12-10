import {coachScenario} from '../src/scenarios.mjs';

// Input is untrusted JSON text; accept only the exact scenario contract.
export function acceptAnswer(text, scenarioId) {
  const scenario = coachScenario(scenarioId);
  if (!scenario || typeof text !== 'string') return false;

  try {
    const answer = JSON.parse(text);
    if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) {
      return false;
    }

    const requiredKeys = ['kind', 'ruleId', 'cardId', 'explanation'];
    if (
      Object.keys(answer).length !== requiredKeys.length ||
      !requiredKeys.every(key => Object.hasOwn(answer, key))
    ) {
      return false;
    }

    return (
      answer.kind === scenario.kind &&
      answer.ruleId === scenario.rule &&
      answer.cardId === (scenario.id === 'suggest' ? 'practice-red-3' : null) &&
      typeof answer.explanation === 'string' &&
      answer.explanation.length >= 10 &&
      answer.explanation.length <= 1200
    );
  } catch {
    return false;
  }
}
