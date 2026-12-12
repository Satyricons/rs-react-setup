import { useState } from 'react';

function BuggyComponent(): never {
  throw new Error('Simulated render crash triggered by user.');
}

export function CrashTrigger() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    return <BuggyComponent />;
  }

  return (
    <button type="button" className="crash-button" onClick={() => setShouldCrash(true)}>
      Trigger Render Error
    </button>
  );
}
