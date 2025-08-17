import type { Project, Service, Deployment, User, Domain } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex@example.com',
  avatarUrl: 'https://placehold.co/100x100.png',
};

const domain1: Domain = {
  id: 'dom-1',
  name: 'docs.my-company.com',
  status: 'connected',
  serviceId: 'svc-1',
}

const domain2: Domain = {
  id: 'dom-2',
  name: 'api.my-company.com',
  status: 'pending',
  serviceId: 'svc-2',
}

const deployment1: Deployment = {
  id: 'dep-1',
  serviceId: 'svc-1',
  buildId: 'build-1',
  status: 'active',
  url: 'https://my-docs.localtest.me',
  createdAt: '2023-10-26T10:00:00Z',
  commitSha: 'a1b2c3d',
  commitMessage: 'feat: Initial documentation setup',
};

const deployment2: Deployment = {
  id: 'dep-2',
  serviceId: 'svc-1',
  buildId: 'build-2',
  status: 'succeeded',
  url: 'https://my-docs-old.localtest.me',
  createdAt: '2023-10-25T14:30:00Z',
  commitSha: 'e4f5g6h',
  commitMessage: 'docs: Update installation guide',
};

const deployment3: Deployment = {
  id: 'dep-3',
  serviceId: 'svc-2',
  buildId: 'build-3',
  status: 'active',
  url: 'https://api.localtest.me',
  createdAt: '2023-10-26T11:00:00Z',
  commitSha: 'i7j8k9l',
  commitMessage: 'fix: User authentication bug',
};

const service1: Service = {
  id: 'svc-1',
  name: 'docs',
  type: 'static-site',
  projectId: 'proj-1',
  status: 'healthy',
  lastDeployed: '2023-10-26T10:00:00Z',
  url: 'https://my-docs.localtest.me',
  deployments: [deployment1, deployment2],
  domains: [domain1],
};

const service2: Service = {
  id: 'svc-2',
  name: 'api-gateway',
  type: 'docker-app',
  projectId: 'proj-1',
  status: 'healthy',
  lastDeployed: '2023-10-26T11:00:00Z',
  url: 'https://api.localtest.me',
  deployments: [deployment3],
  domains: [domain2],
};

const service3: Service = {
  id: 'svc-3',
  name: 'frontend-app',
  type: 'static-site',
  projectId: 'proj-2',
  status: 'deploying',
  lastDeployed: '2023-10-26T12:00:00Z',
  url: 'https://webapp.localtest.me',
  deployments: [],
  domains: [],
};

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Monorepo Platform',
    repoUrl: 'github.com/user/platform',
    createdAt: '2023-10-20T09:00:00Z',
    ownerId: 'user-1',
    services: [service1, service2],
  },
  {
    id: 'proj-2',
    name: 'Customer Web App',
    repoUrl: 'github.com/user/webapp',
    createdAt: '2023-09-15T11:20:00Z',
    ownerId: 'user-1',
    services: [service3],
  },
];

export const mockLogs: string[] = [
  'info: Starting build process...',
  'info: Cloning repository from github.com/user/platform...',
  'info: Repository cloned successfully.',
  'info: Detecting framework...',
  'info: Found Next.js static export project.',
  'info: Running "npm ci"...',
  'info: Dependencies installed.',
  'info: Running "npm run build"...',
  'build: Creating an optimized production build...',
  'build: Compiled successfully.',
  'build: Page sizes after build:',
  'build: / (1.2 kB)',
  'build: /_app (25.3 kB)',
  'build: /404 (987 B)',
  'info: Build succeeded.',
  'info: Uploading build artifacts to object storage...',
  'info: Artifacts uploaded.',
  'info: Creating new deployment...',
  'info: Routing traffic to new deployment.',
  'success: Deployment complete! Your site is live at https://my-docs.localtest.me',
];

export const mockMetrics = {
  requestCount: [
    { name: '12:00', value: 120 },
    { name: '13:00', value: 150 },
    { name: '14:00', value: 130 },
    { name: '15:00', value: 180 },
    { name: '16:00', value: 210 },
    { name: '17:00', value: 190 },
  ],
  p95Latency: [
    { name: '12:00', value: 80 },
    { name: '13:00', value: 85 },
    { name: '14:00', value: 75 },
    { name: '15:00', value: 90 },
    { name: '16:00', value: 95 },
    { name: '17:00', value: 88 },
  ],
};