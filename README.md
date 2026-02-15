# 🚀 RFP Studio – AI-Powered Proposal Automation

RFP Studio is a modern web application that automates the process of understanding Request for Proposals (RFPs) and generating structured, editable proposals.

Instead of manually reading long documents and writing proposals from scratch, users can upload RFP PDFs and get a ready-to-edit proposal along with insights and comparisons.

---

## ✨ Features

### 📂 Upload & Process RFPs
- Upload one or multiple RFP PDFs
- Track processing status in real-time
- AI pipeline visualization (Parsing → Requirements → Pricing)

### 📊 Requirement Understanding
- Structured extraction of key requirements
- Categorized into:
  - Technical
  - Timeline
- Improves clarity before proposal generation

### 📝 Proposal Generation
- Generates structured proposals with:
  - Executive Summary
  - Technical Approach
  - Implementation Plan
  - Pricing
- Fully editable (Notion / Docs-like experience)

### 📈 Multi-RFP Comparison
- Compare multiple RFPs simultaneously
- Visual insights using pie charts:
  - Gains
  - Principal Amount
  - Time (duration)

### 📤 Export Options
- PDF (client-ready)
- DOCX (editable)
- TXT (basic)

### 🎨 Premium UI
- Built with glassmorphism + 3D feel
- Clean, modern dashboard
- Focus on usability and clarity

---

## 🧠 Product Philosophy

> This is not a chatbot.  
> This is a **proposal operating system**.

RFP Studio focuses on:
- Structured workflows  
- Editable outputs  
- Decision-making insights  

---

## 🏗️ Tech Stack

- **Frontend:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS + ShadCN UI
- **Charts:** Recharts
- **State/Data:** React Query (TanStack)
- **Icons:** Lucide React

---

## 📁 Project Structure




src/
├── app/
│ ├── page.tsx (Dashboard)
│ ├── rfps/
│ │ └── [id]/
│ │ ├── processing/
│ │ └── requirements/
│ ├── compare/
│ ├── team/
│ └── settings/
│
├── components/
│ ├── shell/ (Sidebar, Topbar)
│ ├── dashboard/
│ ├── rfps/
│ ├── compare/
│ ├── auth/
│ └── ui/ (ShadCN components)
│
├── lib/
│ ├── api.ts
│ ├── mock.ts
│ ├── types.ts
│ └── utils.ts
