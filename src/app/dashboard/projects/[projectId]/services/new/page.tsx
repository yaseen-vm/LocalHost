'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useParams } from 'next/navigation';

const serviceFormSchema = z.object({
  name: z.string().min(2, 'Service name must be at least 2 characters.'),
  type: z.enum(['static-site', 'docker-app', 'buildpack-app'], {
    required_error: 'You need to select a service type.',
  }),
  branch: z.string().min(1, 'Branch is required.'),
  runCommand: z.string().optional(),
}).refine(data => {
  if ((data.type === 'docker-app' || data.type === 'buildpack-app') && !data.runCommand) {
    return false;
  }
  return true;
}, {
  message: 'Run command is required for this service type.',
  path: ['runCommand'],
});

export default function NewServicePage() {
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const projectId = params.projectId as string;

  const form = useForm<z.infer<typeof serviceFormSchema>>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      name: '',
      branch: 'main',
      type: undefined,
      runCommand: '',
    },
  });

  const serviceType = form.watch('type');

  function onSubmit(values: z.infer<typeof serviceFormSchema>) {
    toast({
      title: 'Service Created',
      description: `Service "${values.name}" has been created.`,
    });
    router.push(`/dashboard/projects/${projectId}/services/svc-1`);
  }

  return (
    <>
      <PageHeader
        title="Create a New Service"
        description="Add a new service to your project."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Service Configuration</CardTitle>
          <CardDescription>Define how your service is built and deployed.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., frontend, api-gateway" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Branch</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., main, develop" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Service Type</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="static-site" />
                          </FormControl>
                          <FormLabel className="font-normal">Static Site</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="docker-app" />
                          </FormControl>
                          <FormLabel className="font-normal">Docker App</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="buildpack-app" />
                          </FormControl>
                          <FormLabel className="font-normal">Buildpack App</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {(serviceType === 'docker-app' || serviceType === 'buildpack-app') && (
                 <FormField
                  control={form.control}
                  name="runCommand"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Run Command</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., npm start, ./my-app" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <Button type="submit">Create Service</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
