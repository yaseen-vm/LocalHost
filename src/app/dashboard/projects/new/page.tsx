'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const projectFormSchema = z.object({
  name: z.string().min(2, 'Project name must be at least 2 characters.'),
  repoUrl: z.string().url('Please enter a valid Git repository URL.'),
});

export default function NewProjectPage() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof projectFormSchema>>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: '',
      repoUrl: '',
    },
  });

  function onSubmit(values: z.infer<typeof projectFormSchema>) {
    toast({
      title: 'Project Created',
      description: `Project "${values.name}" has been created successfully.`,
    });
    // In a real app, you'd get the new project ID and redirect
    router.push('/dashboard/projects/proj-1');
  }

  return (
    <>
      <PageHeader
        title="Create a New Project"
        description="Projects help you organize your services."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
          <CardDescription>Link a Git repository to start deploying.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="My Awesome Project" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="repoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Git Repository URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://github.com/user/repo.git" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Create Project</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
