const writes = new Set(['create','addEvent','review','complete','createFollowup','publish']);
export function makeCall(invoke, timeoutMs = 30000) {
  return async function call(name, payload = {}) {
    let timer;
    try {
      const result = await Promise.race([
        Promise.resolve().then(() => invoke(name, payload)),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(Error(writes.has(name)
            ? 'Atlassian did not respond in time. This action may still complete. Do not repeat it: refresh the exercise and check Jira or Confluence before trying again.'
            : 'Atlassian did not respond in time. Check your connection, then reload Ghostlight from the Jira Apps menu.')), timeoutMs);
        })
      ]);
      if (!result?.ok) throw Error(result?.error || 'Atlassian did not return a valid response.');
      return result.data;
    } finally {
      clearTimeout(timer);
    }
  };
}
