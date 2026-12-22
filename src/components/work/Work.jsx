import Marvel from '/marvel1.png';
import Marvel1 from '/marvel2.png';
import Marvel2 from '/marvel3.png';
import Marvel3 from '/marvel4.png';
import Traffic1 from '/traffic/traffic1.png';
import Traffic2 from '/traffic/traffic2.png';
import Traffic3 from '/traffic/traffic3.png';
import Traffic4 from '/traffic/traffic4.png';
import Traffic5 from '/traffic/traffic5.png';
import Traffic6 from '/traffic/traffic6.png';
import Traffic7 from '/traffic/traffic7.png';
import Traffic8 from '/traffic/traffic8.png';
import Traffic9 from '/traffic/traffic9.png';
import Shop1 from '/shop/shop1.png';
import Shop2 from '/shop/shop2.png';
import Shop3 from '/shop/shop3.png';
import Shop4 from '/shop/shop4.png';
import Shop5 from '/shop/shop5.png';
import Shop6 from '/shop/shop6.png';
import Shop7 from '/shop/shop7.png';
import Shop8 from '/shop/shop8.png';
import Urban1 from '/urban/urban1.jpg';
import Urban2 from '/urban/urban2.jpg';
import Urban3 from '/urban/urban3.jpg';
import Urban4 from '/urban/urban4.jpg';
import Crm1 from '/crm/crm1.jpg';
import Crm2 from '/crm/crm2.jpg';
import Crm3 from '/crm/crm3.jpg';
import TrafficThumb from '/traffic_img.png';
import ShopThumb from '/shop.png';
import MarvelThumb from '/marvel_img.png';
import Project from "../project/Project.jsx";

const projects = [
  {
    title: 'Urban ML',
    name: 'ML-Powered Urban Data Clustering & API Data Pipeline',
    role: 'Lead Data Engineer & ML Developer',
    description: 'A data-driven web app that optimizes retail site selection with spatial analytics and machine learning.',
    highlights: [
      ['API extraction', 'Python pipelines that fetch and merge data from Google Places and OpenStreetMap.'],
      ['Data hygiene', 'geopandas for spatial joins and the Gemini LLM to clean noisy datasets.'],
      ['Machine learning', 'K-Means clustering (scikit-learn) across 11 dimensions to segment city districts.'],
      ['Backend', 'FastAPI and PostgreSQL architecture handling immutable data snapshots.'],
    ],
    tags: ['Python', 'Data Extraction', 'Machine Learning', 'FastAPI', 'PostgreSQL'],
    thumb: Urban1,
    images: [Urban1, Urban2, Urban3, Urban4],
    className: 'md:ml-16',
  },
  {
    title: 'Dealer CRM',
    name: 'Salesforce CRM Implementation for a Car Dealership',
    role: 'Salesforce Developer',
    description: 'A unified system for car sales, inventory tracking and customer support.',
    highlights: [
      ['Solution', 'A Salesforce-based CRM with automated lead management, real-time inventory updates and role-based access for sales, service and inventory teams.'],
      ['Impact', 'More efficient sales, less manual work, more accurate inventory and smoother customer service.'],
    ],
    tags: ['Salesforce CRM', 'Automation', 'Implementation'],
    thumb: Crm1,
    images: [Crm1, Crm2, Crm3],
    className: 'md:ml-5',
    imageFirst: true,
  },
  {
    title: 'Traffic App',
    name: 'Driving Exam Preparation Website',
    role: 'Full-stack developer',
    description: 'Helps users prepare for the Latvian driving exam: traffic rules and road signs with clear explanations, and practice tests by category.',
    tags: ['Next.js', 'MongoDB', 'Web Scraping', 'API'],
    thumb: TrafficThumb,
    images: [Traffic1, Traffic2, Traffic3, Traffic4, Traffic5, Traffic6, Traffic7, Traffic8, Traffic9],
    className: 'md:ml-16',
  },
  {
    title: 'Online store',
    name: 'Online Store',
    role: 'Web developer',
    description: 'A store with several categories of goods (mainly technology). Products can be filtered by category, price range and other parameters, and a logged-in user can view their cart.',
    tags: ['React', 'Web Application'],
    thumb: ShopThumb,
    images: [Shop1, Shop2, Shop3, Shop4, Shop5, Shop6, Shop7, Shop8],
    className: 'md:ml-5',
    imageFirst: true,
  },
  {
    title: 'Marvel app',
    name: 'Marvel App',
    role: 'Web developer',
    description: 'A catalog of Marvel characters and comics built on the Marvel API, with a random character button and a detail view for every entry.',
    tags: ['React', 'API'],
    thumb: MarvelThumb,
    images: [Marvel, Marvel1, Marvel2, Marvel3],
    className: 'md:ml-20',
  },
];

const Work = () => {
  return (
    <div id={'work'} className={'py-10 flex flex-col gap-8'}>
      {projects.map((project) => <Project key={project.title} {...project}/>)}
      <p className={'md:ml-16 px-3 text-lg'}>Other client work is under NDA.</p>
    </div>
  )
}

export default Work;
