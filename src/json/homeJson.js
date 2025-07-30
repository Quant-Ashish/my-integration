import Project from '../assets/icons/Updated/projects.svg';
import ProjectHover from '../assets/icons/Updated/projects 2.svg';
import Branch from '../assets/icons/Updated/Branches.svg';
import BranchHover from '../assets/icons/Updated/Branches 2.svg';
import Pipeline from '../assets/icons/Updated/Pipelines.svg';
import PipelineHover from '../assets/icons/Updated/Pipelines 2.svg';
import Commit from '../assets/icons/Updated/Commits.svg';
import CommitHover from '../assets/icons/Updated/Commits 2.svg';

export const allOptionData = [
  {
    id: 100,
    title: 'PROJECTS',
    logoOne: Project,
    logoTwo: ProjectHover,
    url: '',
  },
  {
    id: 103,
    title: 'BRANCHES',
    logoOne: Branch,
    logoTwo: BranchHover,
    url: '',
  },
  {
    id: 101,
    title: 'PIPELINES',
    logoOne: Pipeline,
    logoTwo: PipelineHover,
    url: '',
  },
  {
    id: 102,
    title: 'COMMITS',
    logoOne: Commit,
    logoTwo: CommitHover,
    url: '',
  },
];

export const logoConfig = {
  // Key can be "id" or "title" (choose the most reliable)
  100: {
    // Project
    logoOne: Project,
    logoTwo: ProjectHover,
  },
  103: {
    // Branch
    logoOne: Branch,
    logoTwo: BranchHover,
  },
  101: {
    // Pipeline
    logoOne: Pipeline,
    logoTwo: PipelineHover,
  },
  102: {
    // Committs
    logoOne: Commit,
    logoTwo: CommitHover,
  },
};

// Default logos
export const defaultLogos = {
  logoOne: Project,
  logoTwo: ProjectHover,
};

export const homeJson = {
  highlightedWordInTaglineColor: '#4A4FC4',
  keywordsAndPhrases: {
    get: '',
    quickAndHassleFree: '',
    insurance: '',
    taglineDescription:
      'Welcome to Gitlab Management System!',
    ourProductsAndServices: 'GITLAB OPTIONS',
    contactUs: 'Contact Us',
    writeUs: 'Write Us',
    travelInsurance: 'Travel Insurance',
    termsAndConditions: 'T&C APPLIED',
    aboutInsuranceDiscount:
      'Over 40 plans with exclusive discount as low as 50% off !',
    aboutInsuranceDescription:
      "Insure Smart, Save Big! Unleash unbeatable protection with our exclusive insurance sale. Lock in savings and fortify your future with tailored coverage. Act fast to seize this limited-time opportunity. Your peace of mind is just a click away. Don't miss out – secure your tomorrow at a fraction of the cost!",
    applyNow: 'Apply Now',
    whyDoYouNeedInsurance: 'Why do you need insurance?',
    whyDoYouNeedInsuranceReason:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
    latestArticle: 'Latest Articles',
    latestArticleDescription:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
    readMore: 'Read More',
    viewMoreArticles: 'View more articles',
    faqs: 'FAQs',
    faqBody: 'Discover answer to common insurance questions.',
    exploreTopArticles: 'Explore Our Top Articles!',
    exploreTopArticlesDescription:
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.',
  },
};
