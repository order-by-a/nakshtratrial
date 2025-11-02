'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

type ClientOnlyTimestampProps = {
  timestamp: string;
};

export function ClientOnlyTimestamp({ timestamp }: ClientOnlyTimestampProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // Or a loading skeleton
  }

  return (
    <>
      {formatDistanceToNow(new Date(timestamp), {
        addSuffix: true,
      })}
    </>
  );
}
