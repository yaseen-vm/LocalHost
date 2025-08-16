import Link from 'next/link';
import { Plus } from 'lucide-react';
import { mockProjects } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { notFound } from 'next/navigation';
import type { Service, ServiceType } from '@/lib/types';
import { cn } from '@/lib/utils';

function getStatusBadgeClass(status: Service['status']) {
  return {
    healthy: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700/50',
    unhealthy: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700/50',
    deploying: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-700/50 animate-pulse',
  }[status];
}

function getServiceTypeBadge(type: ServiceType) {
  const base = "font-mono text-xs";
  switch (type) {
    case 'static-site': return <Badge variant="outline" className={cn(base, "border-blue-400")}>static-site</Badge>;
    case 'docker-app': return <Badge variant="outline" className={cn(base, "border-cyan-400")}>docker-app</Badge>;
    case 'buildpack-app': return <Badge variant="outline" className={cn(base, "border-purple-400")}>buildpack-app</Badge>;
  }
}

export default function ProjectDetailsPage({ params }: { params: { projectId: string } }) {
  const project = mockProjects.find(p => p.id === params.projectId);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={project.name}
        description={`Manage services within the ${project.name} project.`}
      >
        <Link href={`/dashboard/projects/${project.id}/services/new`}>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Service
          </Button>
        </Link>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Services</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Deployed</TableHead>
                <TableHead>URL</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {project.services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">{service.name}</TableCell>
                  <TableCell>{getServiceTypeBadge(service.type)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn('capitalize', getStatusBadgeClass(service.status))}>
                      {service.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(service.lastDeployed).toLocaleString()}</TableCell>
                  <TableCell><Link href={service.url} target="_blank" className="hover:underline text-primary">{service.url}</Link></TableCell>
                  <TableCell className="text-right">
                    <Link href={`/dashboard/projects/${project.id}/services/${service.id}`}>
                      <Button variant="ghost" size="sm">Manage</Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
