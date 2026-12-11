<div align="center">

# Hey, I'm Akshat Rauthan 👋

### Ex-Founding Engineer @TradyLytics · Backend, Distributed Systems & Low-Level Engineer

*I like the parts of software nobody sees: the services, message brokers, and databases that have to keep working at 3 AM.*

<p>
  <a href="https://akshat-rauthan.vercel.app/">
    <img src="https://img.shields.io/badge/Portfolio-Live-00B7FF?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" />
  </a>
  <a href="https://akshatrauthan.github.io/Dev-Akshat-Resumes/AkshatRauthan.pdf">
    <img src="https://img.shields.io/badge/Resume-PDF-E23636?style=for-the-badge&logo=adobeacrobatreader&logoColor=white" alt="Resume" />
  </a>
  <a href="https://www.linkedin.com/in/akshat-rauthan-abba91214">
    <img src="https://img.shields.io/badge/LinkedIn-Akshat_Rauthan-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:akshatrauthan9433@gmail.com">
    <img src="https://img.shields.io/badge/Email-akshatrauthan9433%40gmail.com-1F8A4C?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
  <a href="https://github.com/AkshatRauthan">
    <img src="https://img.shields.io/badge/GitHub-AkshatRauthan-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Haridwar-India-0F172A?style=for-the-badge&logo=googlemaps&logoColor=white" alt="Haridwar, India" />
  <img src="https://komarev.com/ghpvc/?username=AkshatRauthan&color=E23636&style=for-the-badge&label=PROFILE+VIEWS" alt="Profile Views" />
</p>

</div>


## 👋 About Me

- 🎓 Pursuing **B.Tech in Computer Science & Engineering** at **COER University** (`8.93 / 10 CGPA`).
- 🛠️ I build production backends in **Node.js, TypeScript, and Go**, and drop down to **C and C++** to write native **Linux / Wayland** utilities and understand how systems work beneath abstractions.
- 💡 **What I enjoy**: Dissecting distributed failure modes (race conditions, retries, sharding, outbox/DLQs), tuning database queries & P99 latencies, tinkering on **Ubuntu Wayland**, exploring **applied AI/ML**, and geeking out over **Spider-Man / Spider-Verse**.



## 🧭 The Origin Story

1. **The DSA Journey** (`Aug 2023 – May 2024`) — Built my foundation in **C++** with [Decode-DSA-2.0-With-Cpp](https://github.com/AkshatRauthan/Decode-DSA-2.0-With-Cpp) across 22+ modules (pointers, vectors, strings, sorting, binary search).
2. **Development & Applied AI / ML** (`Jun 2024 – 2026`) — Mastered strict TypeScript, React/Next.js, distributed Node.js backends, and NLP/Deep Learning pipelines.
3. **Post-TradyLytics: Systems & Low-Level** (`Aug 2026 – Present`) — After owning live production backends, fell in love with **systems programming** in **Go, C, and C++** on **Linux / Wayland**.



## 💼 Work Experience

### <img src="./public/tradylytics-logo.svg" width="22" height="22" alt="TradyLytics" /> **[TradyLytics](https://www.tradylytics.in)** | *Ex-Founding Engineer (SDE Intern)* | `July 2025 – Aug 2026`
- Primary owner of the production backend infrastructure for an AI-powered trading journal & analytics platform serving **1,000+ traders** in a 4-person engineering team.
- Led the migration of a legacy JavaScript codebase to strict **TypeScript** and re-architected the backend into two clean services, eliminating duplicated logic.
- Redesigned database schemas to pre-calculate rolling trade metrics, reducing **API response time by 30%**.
- Integrated **10+ third-party brokerage platforms** via **Webhooks** and **WebSockets** for a centralized real-time portfolio dashboard (equity, futures, options, crypto).
- Built a **multi-tenant B2B platform** for trading schools to provision student seats and monitor cohort portfolios with AI journaling.
- **Tech:** `Node.js` `TypeScript` `JavaScript` `FastAPI` `Python` `MongoDB` `Redis` `Docker` `WebSockets` `Webhooks`



## 🚀 Featured Projects

### 🌐 Full Stack & Distributed Systems

**[AeroLink](https://github.com/AkshatRauthan/AeroLink/tree/dev)** | *Distributed Systems & Microservices*
- Architected a 7-service flight-booking backend (`Node.js`, `TypeScript`, `pnpm`, `Docker`) fronted by a custom reverse proxy handling auth, IP + path rate limiting, and inline **gRPC** token validation.
- Engineered a **Go** + **Apache Kafka** streaming pipeline for synthetic routes, inventory, and dynamic pricing; added plug-and-play **MySQL** sharding/read-replicas and **RabbitMQ** TTL + DLQ retries.
- **Tech:** `TypeScript` `Go` `gRPC` `Kafka` `RabbitMQ` `MySQL` `Redis` `Kubernetes` `Docker`

**[Vault](https://github.com/AkshatRauthan/Vault)** | *Cryptographic Document Integrity*
- Designed a tamper-detection system for PDF, DOCX, XLSX, and PPTX using **SHA-256**, domain-separated **Merkle trees**, and **Ed25519** signatures—pinpointing the exact modified page and paragraph.
- Integrated **OpenBao** over TLS so user private keys are stored and signed internally without ever reaching the application layer, paired with a React visual-diff viewer.
- **Tech:** `TypeScript` `React` `Node.js` `MongoDB` `Redis` `OpenBao` `Merkle Trees` `Docker`

**[TubeToMd](https://github.com/AkshatRauthan/TubeToMd)** | *AI Study Workspace* | [Live Demo](https://tube-to-md.vercel.app)
- Extracts YouTube or uploaded video transcripts via in-browser **FFmpeg.wasm** + **Groq Whisper** and leverages **NVIDIA NIM (Llama 3.3 70B)** to generate study notes, mind maps, flowcharts, and flashcards.
- Includes a **RAG-powered Q&A chat** with 7 summary personas and transcript translation across 20 languages.
- **Tech:** `TypeScript` `React` `Python` `RAG` `Llama 3.3` `Groq Whisper` `FFmpeg.wasm` `Docker`

**[GitHub Profile Analyser](https://github.com/AkshatRauthan/Github-Profile-Analyser-Frontend)** | *Recruiter Screening Platform* | [Backend](https://github.com/AkshatRauthan/GitHub-Profile-Analyser-Backend) · [Live Demo](https://github-profile-analyser-eight.vercel.app)
- Analyzes public GitHub profiles via REST + GraphQL APIs to generate role-specific persona scores, activity heatmaps, and side-by-side candidate comparisons.
- **Tech:** `TypeScript` `React 19` `Node.js` `Prisma` `MySQL` `GraphQL` `Zustand` `Recharts`

**[Smart HealthCare System](https://github.com/AkshatRauthan/smart-healthcare-system)** | *Full-Stack Healthcare*
- Built a modern patient-doctor platform with **Next.js 15** App Router, **Clerk** authentication, and **Drizzle ORM** on **Neon** serverless PostgreSQL.
- **Tech:** `Next.js 15` `React 19` `TypeScript` `Clerk` `Drizzle ORM` `Neon PostgreSQL` `Tailwind CSS`

**[PixelPing](https://github.com/AkshatRauthan/PixelPing-Extension)** | *Email Read-Receipt Tracker* | [Backend](https://github.com/AkshatRauthan/PixelPing-Backend)
- Pairs a Manifest V3 Chrome extension injecting an *Enable Tracking* toggle into Gmail's compose menu with a Node.js/TypeScript pixel-tracking API.
- **Tech:** `TypeScript` `React` `Chrome MV3` `Node.js` `Express` `Vite`

**[RedStream](https://github.com/AkshatRauthan/RedStream)** | *Blood Donation Platform*
- Full-stack donor-recipient matching platform with registration, authentication, eligibility screening, and a management dashboard.
- **Tech:** `HTML` `CSS` `JavaScript` `PHP` `SQL`



### 🐧 Linux Native Utilities

**[Scott](https://github.com/AkshatRauthan/Scott)** | *Offline Wayland Speech-to-Text*
- Offline voice dictation for **Ubuntu Wayland** in **Go**—runs `~5x` faster than real time on CPU via a quantized 56 MB `whisper.cpp` model loaded on demand (`<500 MB` RAM) and types directly via `ydotool` (`/dev/uinput`).
- **Tech:** `Go` `whisper.cpp` `Wayland` `ydotool` `Linux` `VAD`


**[Scrollshot](https://github.com/AkshatRauthan/ScrollShot)** | *Cross-Platform Scrolling Screenshots*
- Native **Go** CLI capturing long scrollable web pages, editors, and docs into a single continuous image—built to solve the **GNOME Mutter Wayland** gap where `wlr-layer-shell` tools fail.
- **Tech:** `Go` `Linux` `Wayland` `GNOME` `Windows` `CLI`



### 🤖 AI / ML & 📱 Mobile

**[FakeGuard AI](https://github.com/AkshatRauthan/fake-news-detection-using-nlp)** | *NLP & Knowledge Graphs* | [Live Demo](https://kanika-sharma-fakeguard-fake-news-detection-using-nlp.hf.space/)
- Hybrid Passive-Aggressive Classifier + Knowledge Graph fake news detector achieving **99.48% accuracy** across 44,898 articles, deployed on Hugging Face Spaces.
- **Tech:** `Python` `NLP` `Knowledge Graph` `FastAPI` `React 18` `Docker` `Scikit-learn`

**[MarketPulse AI](https://github.com/AkshatRauthan/stock-market-trend-analysis/)** | *Deep Learning Financial Forecasting* | [Live Demo](https://kanika-sharma-marketpulse-stock-market-trend-analysis.hf.space/)
- Predicts next-day AAPL price direction by combining Random Forest ensembles with a TensorFlow **CNN + LSTM + Attention** pipeline and an interactive web dashboard.
- **Tech:** `Python` `TensorFlow` `Scikit-learn` `FastAPI` `React 18` `Docker`

**Customer Sentiment Analysis** | *Transformer Fine-Tuning*
- Built a 3-class sentiment detection pipeline (`Positive`, `Neutral`, `Negative`) by fine-tuning **DistilBERT** on 1.8M filtered high-quality Amazon Customer Reviews.
- **Tech:** `Python` `DistilBERT` `Transformers` `PyTorch` `NLP`

**[Blink](https://github.com/AkshatRauthan/Blink)** | *Offline Cross-Platform File Sharing*
- Privacy-first, 100% offline AirDrop-like file sharing bridging Android, Windows, and Linux via BLE discovery and a hybrid **LAN / WebRTC / Wi-Fi** transfer engine.
- **Tech:** `Flutter` `Dart` `WebRTC` `mDNS` `C++` `Kotlin`



## 🛠️ Technical Skills

| Domain | Stack |
| :--- | :--- |
| **Backend Development** | <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" /> <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go" /> <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" /> <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" /> <img src="https://img.shields.io/badge/Apache_Kafka-231F20?style=for-the-badge&logo=apachekafka&logoColor=white" alt="Kafka" /> <img src="https://img.shields.io/badge/RabbitMQ-FF6600?style=for-the-badge&logo=rabbitmq&logoColor=white" alt="RabbitMQ" /> <img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" /> <img src="https://img.shields.io/badge/gRPC-244C5A?style=for-the-badge&logo=googlecloud&logoColor=white" alt="gRPC" /> <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" /> <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" /> <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" /> <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" /> <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" /> <img src="https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white" alt="Kubernetes" /> <img src="https://img.shields.io/badge/OpenBao-181717?style=for-the-badge&logo=vault&logoColor=white" alt="OpenBao" /> <img src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" alt="Nginx" /> |
| **Systems Programming** | <img src="https://img.shields.io/badge/C++-00599C?style=for-the-badge&logo=cplusplus&logoColor=white" alt="C++" /> <img src="https://img.shields.io/badge/C-A8B9CC?style=for-the-badge&logo=c&logoColor=black" alt="C" /> <img src="https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go" /> <img src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Linux" /> <img src="https://img.shields.io/badge/Wayland-FFBC00?style=for-the-badge&logo=wayland&logoColor=black" alt="Wayland" /> <img src="https://img.shields.io/badge/GNOME-4A86CF?style=for-the-badge&logo=gnome&logoColor=white" alt="GNOME" /> <img src="https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white" alt="Prometheus" /> <img src="https://img.shields.io/badge/k6-7D64FF?style=for-the-badge&logo=k6&logoColor=white" alt="k6" /> <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions" /> |
| **Full Stack Development** | <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /> <img src="https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" /> <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /> <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" /> <img src="https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black" alt="Drizzle ORM" /> <img src="https://img.shields.io/badge/Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white" alt="Clerk" /> <img src="https://img.shields.io/badge/WebRTC-333333?style=for-the-badge&logo=webrtc&logoColor=white" alt="WebRTC" /> <img src="https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white" alt="Flutter" /> <img src="https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white" alt="Dart" /> <img src="https://img.shields.io/badge/Chrome_MV3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome MV3" /> |
| **AI / ML** | <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" /> <img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" alt="PyTorch" /> <img src="https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white" alt="TensorFlow" /> <img src="https://img.shields.io/badge/Hugging_Face-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" alt="Hugging Face" /> <img src="https://img.shields.io/badge/Scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" alt="Scikit-learn" /> <img src="https://img.shields.io/badge/NVIDIA_NIM-76B900?style=for-the-badge&logo=nvidia&logoColor=white" alt="NVIDIA NIM" /> |



## 📚 DSA, Systems & Learning Logs

**[see-plus-plus](https://github.com/AkshatRauthan/see-plus-plus)** (`Nov 2026 – Present`)
- Learning C, C++, Clang/CMake, sanitizers, and low-latency memory internals for systems programming.

**[get-set-go](https://github.com/AkshatRauthan/get-set-go)** (`Aug 2026 – Present`)
- 7-phase Go roadmap covering fundamentals, goroutines/channels, backend services, and native Linux tooling.

**[Decode-DSA-2.0-With-Cpp](https://github.com/AkshatRauthan/Decode-DSA-2.0-With-Cpp)** (`Aug 2023 – May 2024`)
- 22+ structured modules of C++ data structures and algorithms solutions.

**[Full_Stack_Development](https://github.com/AkshatRauthan/Full_Stack_Development)** & **[TypeScript](https://github.com/AkshatRauthan/TypeScript)** (`Jun 2024 – Dec 2024`)
- 23+ web fundamentals modules and 8 TypeScript deep-dive modules (classes, interfaces, generics, narrowing).



<div align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=AkshatRauthan&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1117" height="165" alt="Akshat's GitHub Stats" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=AkshatRauthan&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1117" height="165" alt="Top Languages" />
</div>
