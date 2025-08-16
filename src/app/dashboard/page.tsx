import Link from 'next/link';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { mockProjects } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import type { Service } from '@/lib/types';

function getServiceBadge(status: Service['status']) {
  switch (status) {
    case 'healthy':
      return 'bg-green-500';
    case 'unhealthy':
      return 'bg-red-500';
    case 'deploying':
      return 'bg-yellow-500 animate-pulse';
  }
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An overview of all your projects and services."
      >
        <Link href="/dashboard/projects/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </Link>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockProjects.map((project) => (
          <Link key={project.id} href={`/dashboard/projects/${project.id}`} className="block">
            <Card className="h-full hover:border-primary transition-colors">
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.repoUrl}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Services ({project.services.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service) => (
                       <Badge key={service.id} variant="secondary" className="flex items-center gap-2">
                         <span className={cn("h-2 w-2 rounded-full", getServiceBadge(service.status))}></span>
                         <span>{service.name}</span>
                       </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                 <p className="text-xs text-muted-foreground">Created on {new Date(project.createdAt).toLocaleDateString()}</p>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
