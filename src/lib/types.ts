export type Project = {
  id: string;
  name: string;
  repoUrl: string;
  createdAt: string;
  ownerId: string;
  services: Service[];
};

export type ServiceType = 'static-site' | 'docker-app' | 'buildpack-app';

export type Service = {
  id:string;
  name: string;
  type: ServiceType;
  projectId: string;
  status: 'healthy' | 'unhealthy' | 'deploying';
  lastDeployed: string;
  url: string;
  deployments: Deployment[];
  domains: Domain[];
};

export type DeploymentStatus = 'pending' | 'active' | 'failed' | 'queued' | 'building' | 'succeeded';

export type Deployment = {
  id: string;
  serviceId: string;
  buildId: string;
  status: DeploymentStatus;
  url: string;
  createdAt: string;
  commitSha: string;
  commitMessage: string;
};

export type Build = {
  id: string;
  serviceId: string;
  commitSha: string;
  status: 'queued' | 'building' | 'failed' | 'succeeded';
  logsUrl?: string;
  createdAt: string;
  finishedAt?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};

export type Domain = {
  id: string;
  name: string;
  status: 'connected' | 'pending' | 'error';
  serviceId: string;
};