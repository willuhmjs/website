---
title: "Running a Single-Node Kubernetes Homelab"
description: "For years I assumed Kubernetes was overkill for a single-node homelab. Here is why I was wrong, and what K3s, GitOps, and a modest OptiPlex replaced."
date: 2026-12-14
---

For years, I assumed Kubernetes was overkill for a single-node homelab. Like many homelab enthusiasts, I started out by running Docker containers in a VM on Proxmox. As my ambitions outgrew my skill set at the time, I began to deploy more and more services along with necessary utilities like reverse proxies, automated container updaters, and monitoring stacks. I figured that for a single-node homelab, Kubernetes was far too complicated for what I was doing, and I felt the declarative nature of Docker Compose was perfect for managing my containers efficiently.

## Shifting My Perspective on Kubernetes

However, as I advanced in my career as a system administrator for my university's computer science department, I realized how naive I actually was once I began to lab out a Kubernetes cluster for the first time. Many of the services I was stitching together manually in Docker were either native features of Kubernetes or well-maintained add-ons designed to be managed declaratively through GitOps. When these services became integrated into the platform itself, I was able to spend more time working on advanced features to make my infrastructure robust instead of spending that time micromanaging the basic necessities.

## Hardware and Core Components

To get into the meat and potatoes of what I run now, it's important to note that I don't have very powerful hardware. I have a single-node cluster with an older Intel CPU on a DDR3 platform with 32 gigabytes of memory. Like in my old setup, I still use Proxmox for testing in virtual machines, but I might experiment with KubeVirt in the near future. For most homelabbers, I recommend Proxmox since it's lightweight and easy to use. I run Kubernetes in a VM, and it may comfort you to know that Kubernetes doesn't add a lot of overhead, at least when using lightweight distributions like Rancher's [K3s](https://k3s.io/) with the local-path provisioner. I ended up using less RAM than in my previous setup because K3s bundles core networking and storage natively instead of requiring separate services. You'll notice that as a pattern with a lot of my design decisions, since I learned the hard way that going overkill uses more resources than necessary.

## What Kubernetes Automates for Me

So, what exactly does Kubernetes handle for me that I was previously doing manually? Before, I was manually updating my DNS and an instance of Nginx Proxy Manager each time I added a new host. Now, I just point a single wildcard DNS record at K3s's built-in Traefik ingress, which handles routing across all my subdomains automatically, while cert-manager provisions and renews TLS certificates from my internal CA. I use a lightweight and declarative SSO platform called Authelia which sits in front of Traefik and provides forward-authentication for some of my applications instead of managing separate logins for each of my containers.

In my Docker setup, I relied on Watchtower to handle automatic container updates, but in Kubernetes, I handle updates intentionally through GitOps with FluxCD, which watches my Git repository and declaratively reconciles my cluster from commits.

Many services can't go through a traditional proxy, such as DNS or Git SSH. In Docker, you would solve this by binding a port to the host operating system, but this leads to port collisions between services and makes configuring firewall rules messier because you're multiplexing everything over Layer 4 ports on a single host IP. With Kubernetes, I can take advantage of a load balancer called MetalLB in Layer 2 mode to distribute dedicated LAN IPs to cluster services automatically, allowing me to expose services cleanly on dedicated addresses without issues as the cluster grows. For remote access, I assign Headscale its own LAN IP through MetalLB and port-forward only that service through my router, letting me reach my network remotely without directly exposing the rest of my services to the Internet.

## The Essential Applications I Run

With the foundations of my homelab in place, I can now describe the core applications I rely on every day. After all, the entire point of the homelab for me is to run these workloads, as I get enough lab experience with the tooling from my job already. The most impactful service I run is CoreDNS with Blocky, which acts as a robust and declarative alternative to Pi-hole in my infrastructure and provides local domains for all my services. It's seamlessly paired with a DHCP server so all my clients have access to it without any additional configuration.[^dns] I prefer to use a domain I don't own for local services, so I distribute a root CA certificate to all of my client devices, and I think this is a good option if the domain you want to use is unavailable or expensive. Otherwise, you can just purchase a domain if you don't want to deal with managing certificates for your devices.

Another self-hosted platform I use every day is Vaultwarden, since it seems counterintuitive to store your passwords in a cloud provider. For Git, I like Gitea since it's lightweight and integrates nicely with the rest of my infrastructure. It acts as the single source of truth for my declarative deployments and enables me to store internal tooling I don't intend to publish as open-source software to GitHub.

Some other services I host include Home Assistant for smart devices, Jellyfin for watching local media, and Davis for local contacts and calendar. The heaviest workload I have is a Minecraft server that automatically scales down when nobody is playing on it.[^mcrouter] At the time of writing this blog post, I host about 30 unique services, and all of them use under 10 gigabytes of RAM when the game server is scaled down.

## Declarative Workflows and Disaster Recovery

A common theme throughout this post is my reliance on declarative infrastructure. Everything from DNS to SSO is managed declaratively through GitOps with FluxCD or Ansible. I leverage SOPS with age encryption to safely embed my secrets directly into the repository that Flux decrypts in real time.[^sops]

My volumes are backed up using a custom engine I wrote to ship encrypted snapshots to my NAS[^backups], and I back up my Gitea repository to a private GitHub repo. Even if my main hardware is completely destroyed, I only need access to the NAS and that Git backup to restore my entire homelab. With an imperative model, it would be impossible to reliably reconstruct every piece from memory and would take days instead of minutes to restore my entire cluster from a disaster. For parts I can't manage with GitOps, such as the host operating systems, I use an Ansible playbook to idempotently configure them. As a result, almost every part of my homelab is managed declaratively with little manual intervention.

## Why Kubernetes Is Worth Trying

By shifting most of the work onto the Kubernetes engine while leveraging declarative workflows, I've minimized the manual upkeep that would otherwise be required on a traditional Docker setup. Instead of getting frustrated with constant maintenance, I am able to spend more energy investing in interesting features and applications. The declarative nature combined with frequent backups encourages me to try new ideas and make tweaks without risking my everyday services.

It's a common misconception that Kubernetes is extraordinarily difficult or requires enterprise hardware to run, especially considering I am running it on a modest ten-year-old OptiPlex. Once I got over the initial learning curve and understood the Kubernetes paradigm, everything began to click together and today I would never go back to running scattered Docker containers and manual proxy edits. Therefore, if you're running a few Docker Compose files or VMs and are wondering if K3s is worth it for you, I strongly encourage you to spin up a single-node cluster in a VM and experiment with it. You can move just one or two applications over at first as you learn its paradigm, and you will quickly realize how much simpler it is to run reliable services without spending all your time maintaining them.

[^dns]: CoreDNS handles local zone resolution and forwards external queries to [Blocky](https://0xerr0r.github.io/blocky/) for ad-blocking and filtering, while DHCP hands out the cluster's MetalLB DNS IP to every client on the LAN.
[^mcrouter]: This is handled by [`itzg/mc-router`](https://github.com/itzg/mc-router), which listens for incoming Minecraft client connections and automatically scales the Kubernetes StatefulSet between 0 and 1 replicas without manual intervention.
[^sops]: Flux's `kustomize-controller` natively integrates with [SOPS](https://github.com/getsops/sops) and [`age`](https://github.com/FiloSottile/age)—the private decryption key lives in a single cluster Secret, allowing all other secrets to be safely committed to Git.
[^backups]: You can check out the source code for my backup engine, [Heirloom](https://github.com/willuhmjs/heirloom), on GitHub.
