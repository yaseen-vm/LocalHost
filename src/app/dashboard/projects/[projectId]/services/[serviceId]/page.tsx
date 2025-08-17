import { mockProjects } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, GitCommit, Rocket, Trash2 } from 'lucide-react';
import type { Deployment, DeploymentStatus, Domain } from '@/lib/types';
import { cn } from '@/lib/utils';
import { LogViewer } from '@/components/log-viewer';
import { MetricsChart } from '@/components/metrics-chart';
import { DeploymentDiffDialog } from '@/components/deployment-diff-dialog';
import { Input } from '@/components/ui/input';

function getDeploymentBadgeClass(status: DeploymentStatus) {
  return {
    active: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700/50',
    succeeded: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700/50',
    failed: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700/50',
    pending: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-700/50',
    queued: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-700/50',
    building: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-700/50 animate-pulse',
  }[status];
}

function getDomainStatusBadgeClass(status: Domain['status']) {
  return {
    connected: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700/50',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-700/50',
    error: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700/50',
  }[status];
}

export default function ServiceDetailsPage({ params }: { params: { projectId: string, serviceId: string } }) {
  const project = mockProjects.find(p => p.id === params.projectId);
  const service = project?.services.find(s => s.id === params.serviceId);

  if (!project || !service) {
    notFound();
  }

  const activeDeployment = service.deployments.find(d => d.status === 'active');

  return (
    <>
      <PageHeader
        title={service.name}
        description={`Service in project ${project.name}`}
      >
        <Button>
          <Rocket className="mr-2 h-4 w-4" />
          Manual Deploy
        </Button>
      </PageHeader>

      <Tabs defaultValue="overview">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="deployments">Deployments</TabsTrigger>
          <TabsTrigger value="domains">Domains</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Service Overview</CardTitle>
              <CardDescription>
                Current status and information about the service.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader><CardTitle className="text-sm font-medium">URL</CardTitle></CardHeader>
                <CardContent>
                  <a href={service.url} target="_blank" className="text-primary font-medium hover:underline flex items-center">
                    {service.url} <ArrowUpRight className="h-4 w-4 ml-1" />
                  </a>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-sm font-medium">Status</CardTitle></CardHeader>
                <CardContent>
                  <Badge variant="outline" className={cn('capitalize', getDeploymentBadgeClass(activeDeployment?.status || 'pending'))}>
                    {activeDeployment?.status || 'N/A'}
                  </Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-sm font-medium">Last Deployment</CardTitle></CardHeader>
                <CardContent>
                  <p>{activeDeployment ? new Date(activeDeployment.createdAt).toLocaleString() : 'N/A'}</p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deployments">
          <Card>
            <CardHeader>
              <CardTitle>Deployments</CardTitle>
              <CardDescription>History of all deployments for this service.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Commit</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead><span className="sr-only">Actions</span></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {service.deployments.map((deployment) => (
                    <TableRow key={deployment.id}>
                      <TableCell>
                        <Badge variant="outline" className={cn('capitalize', getDeploymentBadgeClass(deployment.status))}>
                          {deployment.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <GitCommit className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-mono text-sm">{deployment.commitSha.substring(0, 7)}</p>
                            <p className="text-xs text-muted-foreground truncate max-w-xs">{deployment.commitMessage}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(deployment.createdAt).toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        {deployment.status !== 'active' && (
                          <DeploymentDiffDialog currentDeployment={activeDeployment} targetDeployment={deployment} />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="domains">
            <Card>
                <CardHeader>
                    <CardTitle>Manage Domains</CardTitle>
                    <CardDescription>Add and configure custom domains for this service.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <h4 className="font-medium">Add a new domain</h4>
                        <div className="flex gap-2">
                            <Input placeholder="e.g., my-app.com" />
                            <Button>Add Domain</Button>
                        </div>
                    </div>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Domain</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {service.domains.map((domain) => (
                                <TableRow key={domain.id}>
                                    <TableCell className="font-medium">{domain.name}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={cn('capitalize', getDomainStatusBadgeClass(domain.status))}>
                                            {domain.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                            <span className="sr-only">Delete domain</span>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="logs">
          <LogViewer />
        </TabsContent>

        <TabsContent value="metrics">
          <MetricsChart />
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>Manage service settings and environment variables.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Settings form will be here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
