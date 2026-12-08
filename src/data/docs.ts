/**
 * Official documentation for common cloud concepts, used to suggest learning links.
 * `keys` are lower-case names a concept might be called; the longest match wins.
 * `query` makes video/web searches specific ("Kubernetes Service", not "Service").
 * Every URL here was checked to load when it was added.
 */
export type DocEntry = { keys: string[]; title: string; url: string; query?: string };

export const DOCS: DocEntry[] = [
  // Cloud & general
  { keys: ["cloud computing", "cloud"], title: "What is cloud computing? (AWS)", url: "https://aws.amazon.com/what-is-cloud-computing/" },
  { keys: ["infrastructure as code", "iac"], title: "What is Infrastructure as Code? (HashiCorp)", url: "https://developer.hashicorp.com/terraform/tutorials/aws-get-started/infrastructure-as-code" },
  { keys: ["container", "containers", "containerization"], title: "What is a container? (Docker)", url: "https://www.docker.com/resources/what-container/" },
  { keys: ["yaml"], title: "YAML syntax (Ansible docs)", url: "https://docs.ansible.com/projects/ansible/latest/reference_appendices/YAMLSyntax.html" },
  { keys: ["json"], title: "Working with JSON (MDN)", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON" },
  { keys: ["http", "https", "http requests"], title: "An overview of HTTP (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" },
  { keys: ["monitoring", "observability"], title: "Monitoring distributed systems (Google SRE book)", url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
  { keys: ["logging", "logs"], title: "Logs (The Twelve-Factor App)", url: "https://12factor.net/logs" },

  // Linux
  { keys: ["linux", "linux command line", "command line", "terminal"], title: "The Linux command line for beginners (Ubuntu)", url: "https://ubuntu.com/tutorials/command-line-for-beginners" },
  { keys: ["bash scripting", "bash", "shell scripting", "shell script"], title: "Bash Reference Manual (GNU)", url: "https://www.gnu.org/software/bash/manual/bash.html" },
  { keys: ["ssh", "ssh keys"], title: "SSH protocol explained (SSH Academy)", url: "https://www.ssh.com/academy/ssh" },
  { keys: ["file permissions", "linux permissions", "chmod"], title: "File permissions and attributes (ArchWiki)", url: "https://wiki.archlinux.org/title/File_permissions_and_attributes" },
  { keys: ["systemd", "systemctl"], title: "systemd documentation", url: "https://systemd.io/" },
  { keys: ["cron", "cron jobs", "crontab"], title: "crontab manual (man7)", url: "https://man7.org/linux/man-pages/man5/crontab.5.html" },

  // Networking
  { keys: ["dns", "domain name system"], title: "What is DNS? (Cloudflare)", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
  { keys: ["ssl/tls", "ssl", "tls", "certificates"], title: "What is SSL/TLS? (Cloudflare)", url: "https://www.cloudflare.com/learning/ssl/what-is-ssl/" },
  { keys: ["tcp/ip", "tcp", "ip address"], title: "What is TCP/IP? (Cloudflare)", url: "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/" },
  { keys: ["load balancer", "load balancing", "load balancers"], title: "What is load balancing? (Cloudflare)", url: "https://www.cloudflare.com/learning/performance/what-is-load-balancing/" },
  { keys: ["cidr", "cidr blocks", "ip ranges"], title: "What is CIDR? (AWS)", url: "https://aws.amazon.com/what-is/cidr/" },

  // AWS
  { keys: ["aws", "amazon web services"], title: "AWS documentation", url: "https://docs.aws.amazon.com/" },
  { keys: ["ec2", "amazon ec2", "ec2 instances"], title: "Amazon EC2 user guide", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html", query: "AWS EC2" },
  { keys: ["s3", "amazon s3", "s3 buckets"], title: "Amazon S3 user guide", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html", query: "AWS S3" },
  { keys: ["vpc", "amazon vpc", "virtual private cloud"], title: "Amazon VPC user guide", url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html", query: "AWS VPC" },
  { keys: ["subnets", "subnet"], title: "Subnets for your VPC (AWS)", url: "https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html", query: "AWS VPC subnets" },
  { keys: ["security groups", "security group"], title: "Security groups (AWS VPC)", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html", query: "AWS security groups" },
  { keys: ["route tables", "route table"], title: "Route tables (AWS VPC)", url: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html", query: "AWS route tables" },
  { keys: ["internet gateway", "igw"], title: "Internet gateways (AWS VPC)", url: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html", query: "AWS internet gateway" },
  { keys: ["nat gateway", "nat"], title: "NAT gateways (AWS VPC)", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html", query: "AWS NAT gateway" },
  { keys: ["iam", "aws iam", "identity and access management"], title: "AWS IAM user guide", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html", query: "AWS IAM" },
  { keys: ["iam roles", "iam role"], title: "IAM roles (AWS)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html", query: "AWS IAM roles" },
  { keys: ["iam policies", "iam policy"], title: "Policies and permissions in IAM (AWS)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html", query: "AWS IAM policies" },
  { keys: ["auto scaling", "autoscaling", "auto scaling groups"], title: "Amazon EC2 Auto Scaling user guide", url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html", query: "AWS Auto Scaling" },
  { keys: ["application load balancer", "alb", "elb", "elastic load balancing"], title: "Elastic Load Balancing user guide (AWS)", url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html", query: "AWS Elastic Load Balancing" },
  { keys: ["route 53", "route53"], title: "Amazon Route 53 developer guide", url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html", query: "AWS Route 53" },
  { keys: ["cloudformation", "aws cloudformation"], title: "AWS CloudFormation user guide", url: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html" },
  { keys: ["lambda", "aws lambda", "serverless"], title: "AWS Lambda developer guide", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html", query: "AWS Lambda" },
  { keys: ["cloudfront", "amazon cloudfront", "cdn"], title: "Amazon CloudFront developer guide", url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html", query: "AWS CloudFront" },
  { keys: ["rds", "amazon rds"], title: "Amazon RDS user guide", url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html", query: "AWS RDS" },
  { keys: ["cloudwatch", "amazon cloudwatch"], title: "Amazon CloudWatch user guide", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html", query: "AWS CloudWatch" },
  { keys: ["ecs", "amazon ecs", "fargate"], title: "Amazon ECS developer guide", url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html", query: "AWS ECS" },
  { keys: ["eks", "amazon eks"], title: "Amazon EKS user guide", url: "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html", query: "AWS EKS" },
  { keys: ["ecr", "amazon ecr"], title: "Amazon ECR user guide", url: "https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html", query: "AWS ECR" },
  { keys: ["azure", "microsoft azure"], title: "Azure documentation", url: "https://learn.microsoft.com/en-us/azure/" },
  { keys: ["gcp", "google cloud"], title: "Google Cloud documentation", url: "https://docs.cloud.google.com/docs" },

  // Docker
  { keys: ["docker"], title: "Get started with Docker (Docker docs)", url: "https://docs.docker.com/learn/content/what-is-a-container/" },
  { keys: ["dockerfile", "docker images", "docker image"], title: "Dockerfile reference (Docker docs)", url: "https://docs.docker.com/reference/dockerfile/", query: "Dockerfile" },
  { keys: ["docker compose", "compose"], title: "Docker Compose (Docker docs)", url: "https://docs.docker.com/compose/" },
  { keys: ["docker volumes", "volumes"], title: "Volumes (Docker docs)", url: "https://docs.docker.com/engine/storage/volumes/", query: "Docker volumes" },
  { keys: ["docker networking", "docker networks"], title: "Networking overview (Docker docs)", url: "https://docs.docker.com/engine/network/" },
  { keys: ["multi-stage builds", "multi-stage build"], title: "Multi-stage builds (Docker docs)", url: "https://docs.docker.com/build/building/multi-stage/", query: "Docker multi-stage builds" },

  // Kubernetes
  { keys: ["kubernetes", "k8s"], title: "Kubernetes overview (kubernetes.io)", url: "https://kubernetes.io/docs/concepts/overview/" },
  { keys: ["pod", "pods", "kubernetes pods"], title: "Pods (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/workloads/pods/", query: "Kubernetes pods" },
  { keys: ["deployment", "deployments", "kubernetes deployment"], title: "Deployments (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/", query: "Kubernetes Deployment" },
  { keys: ["service", "services", "kubernetes service"], title: "Service (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/services-networking/service/", query: "Kubernetes Service" },
  { keys: ["ingress", "kubernetes ingress"], title: "Ingress (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/services-networking/ingress/", query: "Kubernetes Ingress" },
  { keys: ["configmap", "configmaps"], title: "ConfigMaps (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/configuration/configmap/", query: "Kubernetes ConfigMap" },
  { keys: ["secret", "secrets", "kubernetes secrets"], title: "Secrets (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/configuration/secret/", query: "Kubernetes Secrets" },
  { keys: ["namespace", "namespaces"], title: "Namespaces (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/", query: "Kubernetes namespaces" },
  { keys: ["persistent volume", "persistent volumes", "pvc"], title: "Persistent Volumes (Kubernetes docs)", url: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/", query: "Kubernetes persistent volumes" },
  { keys: ["kubectl"], title: "kubectl reference (Kubernetes docs)", url: "https://kubernetes.io/docs/reference/kubectl/" },
  { keys: ["helm", "helm charts"], title: "Helm quickstart guide", url: "https://helm.sh/docs/intro/quickstart/" },

  // Terraform
  { keys: ["terraform"], title: "What is Terraform? (HashiCorp)", url: "https://developer.hashicorp.com/terraform/intro" },
  { keys: ["terraform state", "state file"], title: "Terraform state (HashiCorp)", url: "https://developer.hashicorp.com/terraform/language/state", query: "Terraform state" },
  { keys: ["terraform modules", "modules"], title: "Terraform modules (HashiCorp)", url: "https://developer.hashicorp.com/terraform/language/modules", query: "Terraform modules" },
  { keys: ["terraform providers", "providers"], title: "Terraform providers (HashiCorp)", url: "https://developer.hashicorp.com/terraform/language/providers", query: "Terraform providers" },
  { keys: ["terraform variables", "input variables", "variables"], title: "Terraform input variables (HashiCorp)", url: "https://developer.hashicorp.com/terraform/language/values/variables", query: "Terraform variables" },
  { keys: ["terraform backend", "remote state", "backends"], title: "Terraform backends (HashiCorp)", url: "https://developer.hashicorp.com/terraform/language/backend", query: "Terraform backend" },
  { keys: ["ansible"], title: "Getting started with Ansible", url: "https://docs.ansible.com/projects/ansible/latest/getting_started/index.html" },

  // Git & CI/CD
  { keys: ["git", "version control"], title: "Pro Git book (git-scm.com)", url: "https://git-scm.com/book/en/v2" },
  { keys: ["git branches", "branching", "branches"], title: "Git branching (Pro Git)", url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell", query: "Git branching" },
  { keys: ["github"], title: "GitHub documentation", url: "https://docs.github.com/en/get-started" },
  { keys: ["pull requests", "pull request"], title: "About pull requests (GitHub docs)", url: "https://docs.github.com/en/pull-requests/reference/pull-requests", query: "GitHub pull requests" },
  { keys: ["github actions"], title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
  { keys: ["ci/cd", "continuous integration", "continuous deployment", "pipelines"], title: "What is CI/CD? (Red Hat)", url: "https://www.redhat.com/en/topics/devops/what-is-ci-cd", query: "CI/CD pipeline" },
  { keys: ["jenkins"], title: "Jenkins user documentation", url: "https://www.jenkins.io/doc/" },

  // Servers, monitoring, data
  { keys: ["nginx"], title: "Nginx beginner's guide", url: "https://nginx.org/en/docs/beginners_guide.html" },
  { keys: ["apache", "apache httpd"], title: "Apache HTTP Server: getting started", url: "https://httpd.apache.org/docs/current/getting-started.html", query: "Apache web server" },
  { keys: ["prometheus"], title: "Prometheus overview", url: "https://prometheus.io/docs/introduction/overview/" },
  { keys: ["grafana"], title: "Introduction to Grafana", url: "https://grafana.com/docs/grafana/latest/introduction/" },
  { keys: ["python"], title: "The Python tutorial", url: "https://docs.python.org/3/tutorial/" },
  { keys: ["node.js", "nodejs", "node"], title: "Introduction to Node.js", url: "https://nodejs.org/learn/getting-started/introduction-to-nodejs" },
  { keys: ["postgresql", "postgres"], title: "PostgreSQL tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html" },
  { keys: ["mysql"], title: "MySQL tutorial", url: "https://dev.mysql.com/doc/refman/8.4/en/tutorial.html" },
  { keys: ["redis"], title: "Get started with Redis", url: "https://redis.io/docs/latest/get-started/" },
];
