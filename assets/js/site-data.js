/**
 * ciwhiz.github.io — Site Configuration & Bilingual Copy (KO / EN)
 *
 * 앱이나 새 프로젝트를 추가하려면 아래 `projects` 배열에 항목을 추가/수정하면 됩니다.
 * To add or update apps/projects, edit the `projects` array below.
 */

window.SITE_DATA = {
  profile: {
    handle: "ciwhiz",
    website: "https://ciwhiz.github.io",
    githubUrl: "https://github.com/ciwhiz",
    email: "ciwhiz@gmail.com"
  },

  i18n: {
    ko: {
      pageTitle: "ciwhiz — 개발자 홈 & 프로젝트",
      pageDescription: "ciwhiz의 공식 개발자 웹사이트입니다. 모바일 앱, 웹 도구 및 소프트웨어 프로젝트를 소개합니다.",
      skipToContent: "본문으로 바로가기",
      nav: {
        about: "소개",
        projects: "앱 & 프로젝트",
        contact: "문의",
        toggleMenu: "메뉴 열기",
        toggleTheme: "테마 전환",
        toggleLang: "영어로 전환"
      },
      hero: {
        status: "Independent Developer · Software & Apps",
        titleLead: "일상을 편리하게 만드는",
        titleAccent: "앱과 소프트웨어",
        titleTail: "를 만듭니다.",
        subtitle: "안녕하세요, ciwhiz입니다. 모바일 애플리케이션부터 실용적인 웹 도구까지, 깔끔한 설계와 안정적인 사용자 경험에 집중해 직접 만들고 운영합니다.",
        primaryCta: "프로젝트 보기",
        secondaryCta: "GitHub 방문",
        cardFooter: "공식 개발자 웹사이트",
        copyUrl: "주소 복사"
      },
      focus: {
        kicker: "What I Build",
        title: "주요 개발 분야",
        desc: "복잡한 문제를 단순하고 직관적인 제품으로 풀어내는 데 집중합니다.",
        items: [
          {
            icon: "mobile",
            title: "모바일 앱 개발",
            desc: "사용자가 매일 부담 없이 사용할 수 있는 가볍고 직관적인 모바일 애플리케이션을 기획하고 출시합니다."
          },
          {
            icon: "web",
            title: "웹 & 실용 도구",
            desc: "불필요한 의존성을 줄이고 빠르게 동작하는 정적 웹사이트와 생산성 도구를 설계합니다."
          },
          {
            icon: "craft",
            title: "지속적인 개선과 운영",
            desc: "출시 이후에도 사용자 피드백을 반영하며 성능, 안정성, 사용성을 꾸준히 다듬어 나갑니다."
          }
        ]
      },
      projects: {
        kicker: "Apps & Projects",
        title: "프로젝트 쇼케이스",
        desc: "직접 개발하고 운영 중인 앱과 오픈소스 프로젝트입니다. 새 프로젝트가 공개될 때마다 이곳에 업데이트됩니다.",
        filters: {
          all: "전체",
          app: "모바일 앱",
          web: "웹 & 도구"
        },
        viewLink: "자세히 보기",
        empty: "해당 카테고리에 등록된 프로젝트가 없습니다."
      },
      contact: {
        kicker: "Support & Contact",
        title: "문의 및 앱 지원",
        desc: "출시된 앱 사용 중 문의, 버그 제보, 협업 제안이 있다면 언제든 편하게 연락해 주세요.",
        emailLabel: "이메일 (클릭하여 복사)",
        emailMailtoLabel: "메일 앱으로 보내기",
        githubLabel: "GitHub 프로필"
      },
      footer: {
        copyright: "© 2026 ciwhiz. All rights reserved.",
        top: "맨 위로"
      },
      toast: {
        urlCopied: "웹사이트 주소가 복사되었습니다.",
        emailCopied: "이메일 주소가 복사되었습니다."
      },
      notFound: {
        pageTitle: "404 — 페이지를 찾을 수 없습니다 | ciwhiz",
        title: "페이지를 찾을 수 없습니다",
        desc: "요청하신 주소가 변경되었거나 삭제되었습니다. 아래 버튼을 눌러 홈으로 이동해 주세요.",
        backHome: "홈으로 돌아가기"
      }
    },

    en: {
      pageTitle: "ciwhiz — Developer Home & Projects",
      pageDescription: "Official developer website of ciwhiz. Showcasing mobile applications, web tools, and software projects.",
      skipToContent: "Skip to main content",
      nav: {
        about: "About",
        projects: "Apps & Projects",
        contact: "Contact",
        toggleMenu: "Toggle navigation menu",
        toggleTheme: "Toggle light/dark theme",
        toggleLang: "Switch to Korean"
      },
      hero: {
        status: "Independent Developer · Software & Apps",
        titleLead: "Building thoughtful",
        titleAccent: "apps & software",
        titleTail: " for everyday use.",
        subtitle: "Hi, I'm ciwhiz. I design, build, and maintain mobile applications and practical web software with a focus on clarity, speed, and reliability.",
        primaryCta: "Explore Projects",
        secondaryCta: "Visit GitHub",
        cardFooter: "Official Developer Site",
        copyUrl: "Copy URL"
      },
      focus: {
        kicker: "What I Build",
        title: "Areas of Focus",
        desc: "Turning everyday problems into clean, dependable digital products.",
        items: [
          {
            icon: "mobile",
            title: "Mobile Applications",
            desc: "Designing and shipping lightweight, intuitive mobile apps built for smooth daily use."
          },
          {
            icon: "web",
            title: "Web & Practical Tools",
            desc: "Crafting fast, minimal web experiences and utilities without unnecessary bloat."
          },
          {
            icon: "craft",
            title: "Continuous Care",
            desc: "Listening to real user feedback and steadily refining stability, performance, and polish."
          }
        ]
      },
      projects: {
        kicker: "Apps & Projects",
        title: "Featured Work",
        desc: "A curated list of apps, web projects, and open-source repositories. New releases are added here as they launch.",
        filters: {
          all: "All",
          app: "Mobile Apps",
          web: "Web & Tools"
        },
        viewLink: "View details",
        empty: "No projects in this category yet."
      },
      contact: {
        kicker: "Support & Contact",
        title: "Get in Touch & App Support",
        desc: "Have a question about an app, found a bug, or want to collaborate? Feel free to reach out anytime.",
        emailLabel: "Email (click to copy)",
        emailMailtoLabel: "Open mail app",
        githubLabel: "GitHub Profile"
      },
      footer: {
        copyright: "© 2026 ciwhiz. All rights reserved.",
        top: "Back to top"
      },
      toast: {
        urlCopied: "Website URL copied to clipboard.",
        emailCopied: "Email address copied to clipboard."
      },
      notFound: {
        pageTitle: "404 — Page Not Found | ciwhiz",
        title: "Page Not Found",
        desc: "The page you are looking for may have been moved or removed. Return to the homepage to continue.",
        backHome: "Back to Home"
      }
    }
  },

  /**
   * 프로젝트 목록
   * category: "app" | "web"
   * links: [{ label: { ko, en }, url }]
   */
  projects: [
    {
      id: "mobile-apps",
      category: "app",
      badge: { ko: "모바일 앱", en: "Mobile App" },
      status: { ko: "운영 중", en: "Active" },
      title: {
        ko: "모바일 애플리케이션",
        en: "Mobile Applications"
      },
      desc: {
        ko: "일상에서 바로 활용할 수 있는 모바일 앱을 개발하고 스토어에 배포·운영하고 있습니다. 앱 관련 문의 및 지원은 아래 연락처를 이용해 주세요.",
        en: "Developing and publishing mobile applications designed for practical everyday use. Use the contact section below for app support and feedback."
      },
      tags: ["Android", "Mobile", "AdMob"],
      links: [
        {
          label: { ko: "문의 및 지원", en: "App Support" },
          url: "#contact",
          external: false
        }
      ]
    },
    {
      id: "ciwhiz-site",
      category: "web",
      badge: { ko: "웹사이트", en: "Web" },
      status: { ko: "Live", en: "Live" },
      title: {
        ko: "ciwhiz.github.io",
        en: "ciwhiz.github.io"
      },
      desc: {
        ko: "외부 테마와 무거운 빌드 도구 없이 순수 HTML, CSS, JavaScript로 직접 제작한 개인 개발자 홈입니다. 다크/라이트 모드와 한/영 전환을 지원합니다.",
        en: "A custom zero-dependency developer homepage built with pure HTML, CSS, and JavaScript. Features instant dark/light themes and Korean/English localization."
      },
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: [
        {
          label: { ko: "소스 코드", en: "Source Code" },
          url: "https://github.com/ciwhiz/ciwhiz.github.io",
          external: true
        }
      ]
    },
    {
      id: "github-oss",
      category: "web",
      badge: { ko: "오픈소스", en: "Open Source" },
      status: { ko: "GitHub", en: "GitHub" },
      title: {
        ko: "GitHub 저장소 모음",
        en: "GitHub Repositories"
      },
      desc: {
        ko: "실험적인 프로토타입, 유틸리티 스크립트, 개인 개발 프로젝트를 GitHub에 기록하고 공유합니다.",
        en: "A collection of personal experiments, developer utilities, and ongoing software projects hosted on GitHub."
      },
      tags: ["Open Source", "Tools", "Experiments"],
      links: [
        {
          label: { ko: "GitHub에서 보기", en: "Browse GitHub" },
          url: "https://github.com/ciwhiz",
          external: true
        }
      ]
    }
  ]
};
