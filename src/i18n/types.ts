export interface FocusArea {
  number: string
  label: string
}

export interface Translations {
  nav: {
    name: string
    home: string
    about: string
    experience: string
    skills: string
    projects: string
    contact: string
    downloadCV: string
    openMenu: string
    closeMenu: string
  }
  home: {
    available: string
    scroll: string
    marqueeLabel: string
    loveLabel: string
    loveHeadline: string
    portfolioLabel: string
    portfolioHeadline: string
    viewAllProjects: string
    /** "{n}" is replaced with a number. */
    worksCount: string
    photosCount: string
    allProjectsCard: string
    noCover: string
    aboutLabel: string
    aboutHeadline: string
    fullProfile: string
    experienceLabel: string
    experienceHeadline: string
    fullExperience: string
    present: string
  }
  aboutPage: {
    label: string
    coreFocus: string
    approach: string
    exploring: string
    factsFocus: string
    factsTopics: string
    factsRecord: string
    factsRecordValue: string
    factsContact: string
    readNext: string
    browseProjects: string
    seeExperience: string
    ctaHeadline: string
  }
  notFound: {
    title: string
    message: string
    backHome: string
  }
  hero: {
    greeting: string
    name: string
    subheadline: string
    headline: string
    intro: string
    ctaPrimary: string
    ctaSecondary: string
    focusAreas: FocusArea[]
  }
  about: {
    label: string
    eyebrow: string
    headline: string
    bio: string[]
  }
  experience: {
    eyebrow: string
    headline: string
    responsibilitiesLabel: string
    skillsLabel: string
  }
  projects: {
    eyebrow: string
    headline: string
    viewButton: string
    order: string
    viewProject: string
  }
  projectDetail: {
    overviewLabel: string
    contributionLabel: string
    contextLabel: string
    lessonsLabel: string
    galleryLabel: string
    videosLabel: string
    linksLabel: string
    worksLabel: string
    driveLabel: string
    backButton: string
    notFound: string
  }
  skills: {
    eyebrow: string
    headline: string
    categories: {
      business: string
      technology: string
      investment: string
      communication: string
    }
  }
  interests: {
    eyebrow: string
    headline: string
    categories: {
      business: string
      technology: string
      investment: string
    }
  }
  contact: {
    eyebrow: string
    headline: string
    supportingText: string
  }
  footer: {
    statement: string
    backToTop: string
    rights: string
    tagline: string
    preEyebrow: string
    copyEmail: string
    copied: string
    sendEmail: string
    followMe: string
    workTogether: string
    quickLinks: string
  }
}
