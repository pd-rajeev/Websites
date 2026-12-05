# NatVoice | Enterprise Voice AI Platform
**Autonomous Voice & Omnichannel AI for Enterprise Telephony.**

## Table of Contents
1. [Overview & Product Positioning](#overview--product-positioning)
2. [SaaS Architecture Design](#saas-architecture-design)
   - [High-Level Architecture](#high-level-architecture)
   - [System Component Breakdown](#system-component-breakdown)
   - [Interactive Live-Call Sequence](#interactive-live-call-sequence)
   - [Lead Capture & Lifecycle Flow](#lead-capture--lifecycle-flow)
3. [Repository Structure](#repository-structure)
4. [Backend API Reference](#backend-api-reference)
5. [Environment Variables](#environment-variables)
6. [Local Development Setup](#local-development-setup)
7. [Production Deployment Guide](#production-deployment-guide)
   - [Building the Frontend](#1-building-the-frontend)
   - [Systemd Service Setup](#2-systemd-service-setup)
   - [Nginx Reverse Proxy & SSL Configuration](#3-nginx-reverse-proxy--ssl-configuration)
8. [Administration & Lead Review](#administration--lead-review)
9. [Operational Commands](#operational-commands)

---

## Overview & Product Positioning

**NatVoice** is an enterprise-grade Autonomous Voice AI and Omnichannel Platform designed for high-concurrency telephony, contact centers, and web engagement. Unlike traditional IVR trees or basic chatbots, NatVoice connects conversational speech recognition directly to enterprise business logic, CRM databases, and calendar tools with sub-200ms streaming latency.

### Core Value Propositions
- **Sub-200ms Streaming Voice Pipeline**: Real-time bi-directional audio streaming over RTP and WebRTC with instant interruption handling (barge-in).
- **Native Carrier & SIP Trunking**: Compatible with existing PBX (Cisco, Avaya, Asterisk, FreePBX), Session Border Controllers (SBCs), and carrier providers (Twilio, Exotel) via standard SIP authentication and RFC 3261 compliance.
- **Agentic AI & Deterministic Tool Execution**: Agents extract caller intents, verify business policies, execute live REST APIs, update CRM records, and schedule calendar appointments mid-conversation.
- **Zero-Hallucination Knowledge Grounding**: Strict Retrieval-Augmented Generation (RAG) bounded by enterprise documentation, product catalogs, and operating policies.
- **Omnichannel State Synchronization**: Single unified intelligence engine deployed across voice calls, SIP lines, and web chat widgets with continuous context preservation.

---

## SaaS Architecture Design

### High-Level Architecture

```
                                  [ Users & Inbound Calls ]
                                             │
                       ┌─────────────────────┴─────────────────────┐
                       ▼                                           ▼
             [ Web Browser / Visitor ]                   [ Phone / PSTN Caller ]
                       │                                           │
                       ▼                                           ▼
          ┌─────────────────────────┐                 ┌─────────────────────────┐
          │   Cloudflare / Nginx    │                 │   Telephony Carriers    │
          │   Reverse Proxy (443)   │                 │   (Twilio / Exotel)     │
          └────────────┬────────────┘                 └────────────┬────────────┘
                       │                                           │
         ┌─────────────┴─────────────┐                             │ SIP / Media Streams
         ▼                           ▼                             ▼
  ┌───────────────┐           ┌───────────────┐       ┌─────────────────────────┐
  │ Static Build  │           │ Express API   │◄──────┤ LiveKit WebRTC / SIP    │
  │ (dist/ SPA)   │           │ Orchestrator  │       │ Voice Agent Engine      │
  │ Port 80 / 443 │           │ Port 2000     │       │ (natvoice.store / 7880) │
  └───────────────┘           └───────┬───────┘       └─────────────────────────┘
                                      │
              ┌───────────────────────┼───────────────────────┐
              ▼                       ▼                       ▼
    ┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
    │  MongoDB Database │   │  Resend / SMTP    │   │ NatVoice Core API │
    │  (natvoicedb)     │   │  Notification     │   │ (LiveKit Trigger) │
    │  Port 27017       │   │  Port 587 / 465   │   │ Port 8000 / HTTPS │
    └───────────────────┘   └───────────────────┘   └───────────────────┘
```

### System Component Breakdown

#### 1. Presentation Layer (Vite + React 19 + Tailwind CSS)
- **Vite 5**: Optimized Single-Page Application (SPA) bundler.
- **React 19**: Modern component architecture utilizing concurrent features and modular sections.
- **Tailwind CSS 3.4**: Responsive design system adhering to enterprise SaaS aesthetics.
- **Framer Motion & Lucide React**: Interactive audio waveforms, status telemetry, and scenario switches.
- **NatVoice Reload Animation**: Standalone page-load component displaying an animated audio waveform and brand reveal overlay.

#### 2. Backend Orchestration Layer (Node.js + Express)
- **Express Server (`server.js`)**: Runs on port `2000`. Serves the compiled production frontend and exposes REST APIs for live demo calls, contact submissions, lead management, and authorization.
- **External Integration Client**: Authenticates against `https://natvoice.store/api/v1/auth/login` to obtain JWT bearer tokens and trigger live outbound phone calls via `https://natvoice.store/api/v1/live-calls/trigger`.
- **Trial & Rate Limiting Engine**: Enforces a strict 300-second (5-minute) trial limit per normalized phone number, tracking elapsed call duration and blocking abused numbers.

#### 3. Database Layer (MongoDB)
Database: `natvoicedb` (configurable via `MONGODB_URI`).
- `voice_demo_trials`: Stores normalized phone numbers, remaining seconds, active call IDs, trial status (`ACTIVE`, `COMPLETED`), and call timestamps.
- `contact_leads`: Stores enterprise inbound requests, company details, monthly call volumes, use cases, and follow-up email dispatch records.
- `users`: Account records for console access.

#### 4. Voice & Telephony Engine
- **LiveKit Server (`/opt/livekit`)**: High-performance WebRTC SFU managing audio streams with sub-200ms latency.
- **Twilio / Exotel Gateway**: Provides PSTN connectivity to dial end-user phones and route inbound calls into LiveKit agent rooms.

---

### Interactive Live-Call Sequence

```mermaid
sequenceDiagram
    autonumber
    actor User as Customer / Lead
    participant UI as NatVoice UI (Modal)
    participant Server as NatVoice Express Backend (:2000)
    participant DB as MongoDB (natvoicedb)
    participant CoreAPI as NatVoice Core LiveKit API
    participant Twilio as Twilio PSTN Gateway

    User->>UI: Enters phone number & clicks "Trigger Test Call"
    UI->>Server: POST /api/demo/start-call { phone_number }
    Server->>DB: Check voice_demo_trials & reserve quota (300s)
    DB-->>Server: Quota Verified (e.g. 300s remaining)
    Server-->>UI: 200 OK { call_id, remaining_seconds }

    UI->>Server: POST /api/test-call { phone_number, name }
    Server->>CoreAPI: POST /api/v1/auth/login (Service Credentials)
    CoreAPI-->>Server: 200 OK { access_token }
    Server->>CoreAPI: POST /api/v1/live-calls/trigger (phone, voicebot_id, livekit)
    CoreAPI->>Twilio: SIP / REST Outbound Call Command
    Twilio->>User: Rings Phone & Bridges to LiveKit Agent
    CoreAPI-->>Server: 200 OK { call_sid, status: "initiated" }
    Server-->>UI: 200 OK { success: true, normalized_phone }

    loop Every 5 Seconds (While Call Active)
        UI->>Server: POST /api/demo/update-call { phone_number, duration_seconds }
        Server->>DB: Decrement remaining_seconds
        DB-->>Server: Updated remaining_seconds
        Server-->>UI: { remaining_seconds, status }
    end

    alt Trial Exceeded (Remaining <= 0)
        UI->>UI: Force Call Termination & Show Enterprise Contact Form
    end
```

---

### Lead Capture & Lifecycle Flow

1. **Lead Submission**:
   - Visitor fills out the enterprise form (via `VoiceDemoModal`, `GetStartedModal`, or embedded forms).
   - Payload submitted to `POST /api/contact/submit`.
   - Record created in `contact_leads` with `email_status: "pending"`.
2. **Notification Dispatch**:
   - Server compiles lead metadata into an HTML dispatch template.
   - Dispatches an email to configured administrators via Resend SMTP or Zoho SMTP.
3. **Lead Review & Administrative Action**:
   - Authorized operators navigate to `/lead-review`.
   - Unlock with `x-lead-review-password`.
   - Review pending submissions and trigger customized follow-up outreach via `POST /api/contact/leads/:id/send-email`.

---

## Repository Structure

```
/var/www/html/NatVoice
├── README.md                           # Documentation & system specification
├── package.json                        # Node.js dependencies & scripts
├── tsconfig.json                       # TypeScript compiler configuration
├── vite.config.ts                      # Vite build & asset pipeline
├── tailwind.config.js                  # Tailwind design tokens & typography
├── server.js                           # Express backend API & production static host
├── contact.js                          # Standalone contact widget handler
├── index.html                          # Entry HTML document
│
├── src/                                # Frontend Source Code
│   ├── main.tsx                        # Application mount point
│   ├── App.tsx                         # Main layout, state routing & modals
│   ├── index.css                       # Global styles, variables & Tailwind directives
│   ├── lib/
│   │   └── utils.ts                    # Class merging utilities (clsx, twMerge)
│   └── components/                     # Modular Page Components
│       ├── Navbar.tsx                  # Fixed navigation & platform dropdowns
│       ├── Hero.tsx                    # Value proposition & split-screen demo
│       ├── ProductStatement.tsx        # 3 core architecture pillars
│       ├── VoicebotsSection.tsx        # Real-time voice engine & scenario switcher
│       ├── RealTimeCalling.tsx         # Inbound/outbound calling architecture
│       ├── SipVoicebots.tsx            # SIP trunking topology & codecs
│       ├── TelephonyIntegrations.tsx   # Twilio, Exotel & CPaaS connectors
│       ├── WebsiteChatbots.tsx         # Omnichannel web chat widget
│       ├── UnifiedChannel.tsx          # Cross-channel orchestration map
│       ├── AgenticAI.tsx               # Reasoning loop & IVR vs Agentic comparison
│       ├── BusinessIntegrations.tsx    # CRM, DB & webhook action execution
│       ├── KnowledgeBaseSection.tsx    # Zero-hallucination RAG grounding
│       ├── ProductEcosystem.tsx        # Full-stack platform architecture
│       ├── SolutionsSection.tsx        # 6 specialized operational workflows
│       ├── IndustriesSection.tsx       # Vertical applicability matrices
│       ├── ProductDashboard.tsx        # Platform observability & console preview
│       ├── EnterpriseSection.tsx       # High-availability, security & SLAs
│       ├── CoreStoryBanner.tsx         # The Enterprise Benchmark metrics
│       ├── FinalCTA.tsx                # Bottom deployment CTA
│       ├── Footer.tsx                  # Global footer & navigation links
│       ├── VoiceDemoModal.tsx          # Interactive phone demo & 5-min timer
│       ├── GetStartedModal.tsx         # Registration & sales lead capture
│       └── LeadReviewPage.tsx          # Password-protected admin lead console
│
├── natvoice-reload-animation-nextjs/   # Standalone reload animation module
│   └── components/
│       ├── NatVoiceReloadAnimation.tsx
│       └── NatVoiceReloadAnimation.module.css
│
├── public/                             # Static Assets
│   ├── favicon.svg                     # Product icon
│   └── natvoice-logo.png               # High-resolution brand logo
│
├── dist/                               # Production build output (generated)
└── systemd/                            # Service management units
    └── natvoice-backend.service        # Systemd service unit definition
```

---

## Backend API Reference

### Public Telephony & Demo Endpoints

| Method | Endpoint | Description | Payload |
|---|---|---|---|
| `POST` | `/api/demo/check-phone` | Inspects remaining trial balance for a phone number | `{ "phone_number": "+1..." }` |
| `POST` | `/api/demo/start-call` | Reserves/authorizes a demo call session (300s quota) | `{ "phone_number": "+1..." }` |
| `POST` | `/api/demo/update-call` | Updates duration & decrements remaining trial seconds | `{ "phone_number": "+1...", "duration_seconds": 15, "is_final": false }` |
| `POST` | `/api/test-call` | Dispatches real PSTN outbound call via LiveKit/Twilio | `{ "phone_number": "+1...", "name": "Alex" }` |

### Enterprise Lead & Contact Endpoints

| Method | Endpoint | Description | Headers / Payload |
|---|---|---|---|
| `POST` | `/api/contact/submit` | Submits enterprise contact inquiry & queues notification | `{ "fullName": "...", "workEmail": "...", "phone": "...", "companyName": "...", "monthlyVolume": "...", "useCase": "..." }` |
| `POST` | `/api/send` | Generic contact message submission | `{ "name": "...", "email": "...", "message": "..." }` |
| `POST` | `/api/auth/signup` | Creates a user account | `{ "email": "...", "password": "..." }` |

### Internal Admin Endpoints (Lead Review)

| Method | Endpoint | Description | Required Headers |
|---|---|---|---|
| `GET` | `/api/contact/leads` | Fetches all submitted leads and trial statistics | `x-lead-review-password: <password>` |
| `POST` | `/api/contact/leads/:id/send-email` | Dispatches manual follow-up email to a specific lead | `x-lead-review-password: <password>` |

---

## Environment Variables

Create or configure a `.env` file in the project root:

```ini
# Application Port (Defaults to 2000 in server.js)
PORT=2000

# MongoDB Connection String
MONGODB_URI=mongodb://admin:NatVoice%21123@localhost:27017/natvoicedb?authSource=admin
MONGODB_DATABASE=natvoicedb

# Admin Lead Review Console Secret
LEAD_REVIEW_PASSWORD=your-secure-admin-password

# Resend SMTP Configuration (Lead Notification Dispatch)
RESEND_SMTP_HOST=smtp.resend.com
RESEND_SMTP_PORT=587
RESEND_SMTP_SECURE=false
RESEND_SMTP_USER=resend
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=noreply@natvoice.in

# Optional Fallback SMTP (Zoho)
ZOHO_SMTP_HOST=smtppro.zoho.com
ZOHO_SMTP_PORT=465
ZOHO_SMTP_USER=admin@natvoice.store
ZOHO_SMTP_PASS=your_zoho_password
```

---

## Local Development Setup

### Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher
- **MongoDB**: Local or remote instance running on port `27017`

### Installation Steps

1. **Clone and navigate to repository**:
   ```bash
   cd /var/www/html/NatVoice
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your local credentials
   ```

4. **Run Vite development server**:
   ```bash
   npm run dev
   ```
   The development frontend starts on `http://localhost:5173`.

5. **Run Node.js backend server (concurrently)**:
   ```bash
   npm start
   ```
   The backend API starts on `http://localhost:2000`.

---

## Production Deployment Guide

### 1. Building the Frontend

Generate the optimized static assets into the `dist/` folder:

```bash
npm run build
```

This compiles TypeScript, executes Tailwind post-processing, and generates minified bundles in `/var/www/html/NatVoice/dist`.

### 2. Systemd Service Setup

The backend server is managed by Systemd to guarantee zero-downtime restarts upon system reboots or failures.

Create or update `/etc/systemd/system/natvoice-backend.service`:

```ini
[Unit]
Description=NatVoice Node.js Backend Server
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/var/www/html/NatVoice
ExecStart=/usr/bin/node /var/www/html/NatVoice/server.js
Restart=on-failure
RestartSec=5
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Enable and start the service:

```bash
systemctl daemon-reload
systemctl enable natvoice-backend.service
systemctl restart natvoice-backend.service
systemctl status natvoice-backend.service
```

### 3. Nginx Reverse Proxy & SSL Configuration

Nginx acts as the TLS termination point and static asset server.

#### Site Configuration (`/etc/nginx/sites-available/www.natvoice.store`):

```nginx
server {
    listen 80;
    server_name www.natvoice.store www.natvoice.in;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name www.natvoice.store www.natvoice.in;

    # Production Static Build Root
    root /var/www/html/NatVoice/dist;
    index index.html;

    # SSL Certificates
    ssl_certificate /etc/letsencrypt/live/natvoice.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/natvoice.in/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # Security Headers
    add_header X-Frame-Options SAMEORIGIN;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";

    # SPA Routing Fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API Proxy to Express Backend
    location /api/ {
        proxy_pass http://127.0.0.1:2000;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static Assets Caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf)$ {
        expires 30d;
        access_log off;
        add_header Cache-Control "public, no-transform";
    }

    # Deny Hidden Files
    location ~ /\.(?!well-known) {
        deny all;
        access_log off;
        log_not_found off;
    }
}
```

Verify and reload Nginx:

```bash
nginx -t
systemctl reload nginx
```

---

## Administration & Lead Review

NatVoice includes a private lead review dashboard for operations and sales teams:

1. **Access URL**: `https://www.natvoice.store/lead-review` (or `https://www.natvoice.in/lead-review`)
2. **Authentication**: Enter the password defined in `LEAD_REVIEW_PASSWORD` (default: `natvoice-durga`).
3. **Capabilities**:
   - Inspect newly submitted enterprise inquiries in real time.
   - Filter leads by status (`Pending` vs `Sent`).
   - Review phone numbers, company names, monthly call volumes, and trial usage.
   - Send custom outbound notification emails directly via Resend SMTP with one click.

---

## Operational Commands

| Task | Command |
|---|---|
| **Rebuild Frontend** | `npm run build` |
| **Restart Backend Service** | `systemctl restart natvoice-backend.service` |
| **Inspect Backend Logs** | `journalctl -u natvoice-backend.service -f` |
| **Inspect Live Server Status** | `systemctl status natvoice-backend.service` |
| **Test Production Local Port** | `curl -I http://localhost:2000/` |
| **Test Domain Response** | `curl -I https://www.natvoice.store/` |
| **Check Nginx Syntax** | `nginx -t` |
| **Reload Nginx** | `systemctl reload nginx` |

---

&copy; 2026 NatVoice AI Technologies Inc. All rights reserved.
# 🎙️ NatVoice AI

> Automate customer conversations with intelligent AI Voicebots & Chatbots for your business.

---

# 🚀 About NatVoice

NatVoice AI is a conversational AI platform that helps businesses automate customer interactions using AI-powered Voicebots and Chatbots integrated with telephony and real-time communication systems.

Businesses can deploy AI agents for:

- Customer Support
- AI Calling
- Appointment Booking
- Lead Qualification
- FAQ Automation
- Virtual Receptionists
- Business Automation
- Customer Engagement

NatVoice AI enables companies to reduce manual workload, improve response time, and provide 24/7 automated communication using real-time AI conversations.

---

# ✨ Why Businesses Choose NatVoice AI

![24/7 Support](https://img.shields.io/badge/24%2F7-Support-green?style=for-the-badge)
![AI Voicebots](https://img.shields.io/badge/AI-Voicebots-blue?style=for-the-badge)
![AI Chatbots](https://img.shields.io/badge/AI-Chatbots-yellow?style=for-the-badge)
![Business Automation](https://img.shields.io/badge/Business-Automation-purple?style=for-the-badge)
![Real Time AI](https://img.shields.io/badge/Real--Time-AI-black?style=for-the-badge)
![Telephony Integration](https://img.shields.io/badge/Telephony-Integration-darkgreen?style=for-the-badge)
![Multilingual AI](https://img.shields.io/badge/Multilingual-AI-brightgreen?style=for-the-badge)
![Voice Automation](https://img.shields.io/badge/Voice-Automation-orange?style=for-the-badge)
![LLMs](https://img.shields.io/badge/LLMs-blueviolet?style=for-the-badge)
![RAG AI](https://img.shields.io/badge/RAG-AI-success?style=for-the-badge)
![Fine Tuning](https://img.shields.io/badge/Fine--Tuning-red?style=for-the-badge)
![Customer Support AI](https://img.shields.io/badge/Customer-Support%20AI-teal?style=for-the-badge)

---

# 🤖 What NatVoice AI Can Do

## 📞 AI Voice Calling

Deploy AI-powered voice agents that can answer customer calls automatically and respond intelligently in real-time.

### Features

✅ Inbound AI Calling  
✅ Outbound AI Calling  
✅ AI Receptionists  
✅ Automated Customer Conversations  
✅ Real-Time Voice Interaction  
✅ AI-Based Call Automation  
✅ Multi-call Handling  

---

# 🏗️ Voice AI Architecture

<p align="center">
   <img src="https://raw.githubusercontent.com/Durga-7780/NatVoice/master/architecture.png" width="100%" />
</p>

## 💬 AI Chatbots

Integrate AI chatbots into websites, business dashboards, or customer support systems.

### Features

✅ Website Chatbot Integration  
✅ AI Customer Support  
✅ FAQ Automation  
✅ Lead Generation  
✅ Instant AI Responses  
✅ Conversational AI Workflows  

---

## 🧠 AI Knowledge Base & Smart Responses

NatVoice AI can be connected with business knowledge bases and company documents to provide accurate and context-aware responses.

AI agents can learn from:

- PDFs
- FAQs
- Business Documents
- Internal Knowledge Bases
- Support Data

This helps businesses deliver smarter and more personalized customer interactions.

---

# 🏢 How NatVoice Helps Businesses

## Reduce Customer Support Costs

Automate repetitive customer interactions and reduce dependency on large support teams.

---

## 24/7 Availability

NatVoice AI works continuously without breaks, allowing businesses to provide round-the-clock customer support.

---

## Faster Customer Response Time

Customers receive immediate responses without waiting in long queues.

---

## Scale Customer Communication

Handle multiple customer interactions simultaneously without increasing manpower.

---

## Improve Customer Experience

Deliver natural and intelligent conversations using advanced conversational AI technology.

---

# 🔌 Easy Integration

NatVoice AI can integrate with:

![SIP VoIP](https://img.shields.io/badge/SIP%2FVoIP-Integration-green?style=for-the-badge)
![Telephony Systems](https://img.shields.io/badge/Telephony-Systems-blue?style=for-the-badge)
![CRM Platforms](https://img.shields.io/badge/CRM-Platforms-orange?style=for-the-badge)
![Websites](https://img.shields.io/badge/Website-Integration-red?style=for-the-badge)
![WebRTC](https://img.shields.io/badge/WebRTC-Streaming-black?style=for-the-badge)
![API Integration](https://img.shields.io/badge/API-Integration-success?style=for-the-badge)

Businesses can integrate NatVoice AI into their existing communication systems with minimal setup.

---

# 🌐 Use Cases

- AI Customer Support
- AI Receptionists
- AI Call Automation
- AI Sales Calling
- Appointment Booking Automation
- AI Lead Qualification
- AI Business Assistants
- Enterprise Communication Automation

---

# ⚙️ Powered By

- Conversational AI
- Large Language Models (LLMs)
- RAG-Based Knowledge Systems
- Real-Time Communication Infrastructure
- AI Voice Automation
- Cloud-Based Deployment
- Scalable AI Pipelines

---

# 📬 Contact Us

Interested in deploying AI Voicebots or Chatbots for your business?

📧 support@natvoice.store

🌐 https://www.natvoice.store/

---

# ⭐ NatVoice AI

> Intelligent AI communication platform for modern businesses.
