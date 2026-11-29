// Command parser utilities
export function parseBountyCommand(commentBody: string): { amount: number; currency: string } | null {
  const match = commentBody.match(/^\/bounty\s+(\d+(?:\.\d+)?)\s+(\w+)$/i);
  if (match) {
    return { amount: parseFloat(match[1]), currency: match[2].toUpperCase() };
  }
  return null;
}

export function isAttemptCommand(commentBody: string): boolean {
  return /^\s*\/\s*attempt\b/i.test(commentBody);
}

/**
 * Handles the `/attempt` command.
 * Records developer intent and updates the "Who's Working on This?" tracker.
 */
export async function handleAttemptCommand(
  payload: any,
  installationId: string
): Promise<void> {
  const issueNumber = payload.issue?.number;
  const commentBody = payload.comment?.body || '';
  const match = commentBody.match(/^\\s*\\/attempt\b/i);
  if (!match) {
    return;
  }

  const username = payload.sender?.login;
  if (!username) {
    return;
  }

  // TODO: persist intent to DB / tracker
  // For now, just log
  console.log(`[attempt] ${username} attempted on issue #${issueNumber}`);
}