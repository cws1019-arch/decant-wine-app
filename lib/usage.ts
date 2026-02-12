const STORAGE_KEY = 'decant_usage';
const MAX_FREE_USES = 2;

interface UsageData {
  count: number;
  resetDate: string;
}

export function getUsageData(): UsageData {
  if (typeof window === 'undefined') {
    return { count: 0, resetDate: getResetDate() };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { count: 0, resetDate: getResetDate() };
    }

    const data: UsageData = JSON.parse(stored);
    
    // Check if we need to reset (new month)
    const resetDate = new Date(data.resetDate);
    const now = new Date();
    
    if (now > resetDate) {
      return { count: 0, resetDate: getResetDate() };
    }

    return data;
  } catch (error) {
    console.error('Error reading usage data:', error);
    return { count: 0, resetDate: getResetDate() };
  }
}

export function incrementUsage(): UsageData {
  const current = getUsageData();
  const updated = {
    count: current.count + 1,
    resetDate: current.resetDate,
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving usage data:', error);
    }
  }

  return updated;
}

export function getRemainingUses(): number {
  const usage = getUsageData();
  return Math.max(0, MAX_FREE_USES - usage.count);
}

export function canUse(): boolean {
  return getRemainingUses() > 0;
}

function getResetDate(): string {
  const now = new Date();
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return nextMonth.toISOString();
}

export function getResetDateString(): string {
  const usage = getUsageData();
  const resetDate = new Date(usage.resetDate);
  return resetDate.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  });
}
