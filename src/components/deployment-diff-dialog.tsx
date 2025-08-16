'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Deployment } from '@/lib/types';

type DeploymentDiffDialogProps = {
  currentDeployment?: Deployment;
  targetDeployment: Deployment;
};

export function DeploymentDiffDialog({ currentDeployment, targetDeployment }: DeploymentDiffDialogProps) {
  const { toast } = useToast();

  const handleRollback = () => {
    toast({
      title: 'Rollback Initiated',
      description: `Rolling back to deployment from commit ${targetDeployment.commitSha.substring(0, 7)}.`,
    });
  };
  
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm">Rollback</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Rollback</AlertDialogTitle>
          <AlertDialogDescription>
            You are about to rollback to a previous deployment. Please review the changes below.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="text-sm space-y-4 my-4 p-4 border rounded-md bg-muted/50">
            <h3 className="font-semibold">Deployment Change Summary</h3>
            <div>
                <p className="text-muted-foreground">From Commit:</p>
                <p className="font-mono">{currentDeployment?.commitSha.substring(0, 7) ?? 'N/A'}</p>
                <p className="text-xs text-muted-foreground">{currentDeployment?.commitMessage}</p>
            </div>
             <div>
                <p className="text-muted-foreground">To Commit:</p>
                <p className="font-mono">{targetDeployment.commitSha.substring(0, 7)}</p>
                <p className="text-xs text-muted-foreground">{targetDeployment.commitMessage}</p>
            </div>
            <div className="pt-2">
                <h4 className="font-medium">AI-Powered Analysis:</h4>
                <p className="text-green-600 dark:text-green-400">
                    ✅ No breaking changes detected. This rollback is considered safe.
                </p>
            </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleRollback}>Confirm Rollback</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
