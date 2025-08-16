'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pause, Play, Trash2 } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { mockLogs } from '@/lib/mock-data';

export function LogViewer() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setLogs(prevLogs => {
        if (prevLogs.length < mockLogs.length) {
          return [...prevLogs, mockLogs[prevLogs.length]];
        }
        clearInterval(interval);
        return prevLogs;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const togglePause = () => setIsPaused(p => !p);
  const clearLogs = () => setLogs([]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Live Logs</CardTitle>
          <CardDescription>Streaming logs from the active deployment.</CardDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={togglePause}>
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            <span className="sr-only">{isPaused ? 'Resume' : 'Pause'} Logs</span>
          </Button>
          <Button variant="outline" size="icon" onClick={clearLogs}>
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Clear Logs</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 w-full rounded-md border bg-black p-4 font-mono text-sm text-white">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-gray-500">{String(index + 1).padStart(3, '0')}</span>
              <p>{log}</p>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
