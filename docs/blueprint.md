# **App Name**: MiniRender Dashboard

## Core Features:

- Dashboard UI: Display project and service details, build statuses, and deployment information.
- Deployment Configuration: Provide a form to specify git repository details and deploy branch, triggering builds when necessary.
- Log Viewer: Show streaming logs from Docker containers, offering insights into runtime behavior and troubleshooting.
- Manual Deployments: Enable triggering a manual deployment (from branch/commit) of services.
- Rollback Deployments: Allow rollback to a previous deployment, reverting to an earlier version of the application. It uses an AI tool to check the differences between each version to avoid deployment errors
- Email OTP Authentication: Implement passwordless authentication with email one-time-passcode
- Metrics Visualization: Visualize basic metrics, like request count and latency per service

## Style Guidelines:

- Primary color: HSL(210, 70%, 50%) which converts to RGB hex value #3685FE; a saturated blue hue evoking reliability.
- Background color: HSL(210, 20%, 95%) which converts to RGB hex value #F0F4FF; a desaturated pale blue for a clean, modern feel.
- Accent color: HSL(180, 60%, 40%) which converts to RGB hex value #29A69B; an analogous, contrasting teal.
- Body and headline font: 'Inter', a grotesque-style sans-serif for a neutral look.
- Crisp, modern icons to represent different service types and actions.
- Clean, grid-based layout for easy navigation and data presentation.
- Subtle transitions for improved user experience when deploying services.