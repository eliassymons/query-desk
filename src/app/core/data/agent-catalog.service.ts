import { Injectable } from '@angular/core';
import { AgentProfile } from '../models/query.models';

const AGENT_CATALOG: AgentProfile[] = [
  {
    id: 'nina-hart',
    name: 'Nina Hart',
    agency: 'Riverside Literary',
    location: 'New York, NY',
    genres: ['Upmarket Fiction', 'Book Club Fiction', 'Historical'],
    wishlist: ['Multi-generational tension', 'Atmospheric settings', 'Sharp emotional stakes'],
    responseWindow: 'Replies to queries in 6-8 weeks',
    submissionNotes: 'Send a query letter with the first 10 pages pasted below.',
    bio: 'Nina is drawn to literary-commercial fiction with elegance, momentum, and a memorable voice.',
    website: 'https://example.com/riverside-literary',
    priority: 'high'
  },
  {
    id: 'carmen-bell',
    name: 'Carmen Bell',
    agency: 'Parlor House',
    location: 'Boston, MA',
    genres: ['Upmarket Fiction', 'Romance', 'Contemporary'],
    wishlist: ['Book club hooks', 'Messy women with interiority', 'Fresh relationship dynamics'],
    responseWindow: 'Usually responds within 4-6 weeks',
    submissionNotes: 'Query only. Include comparable titles if you have them.',
    bio: 'Carmen wants fiction that feels commercial on the surface and deeply human underneath.',
    website: 'https://example.com/parlor-house',
    priority: 'high'
  },
  {
    id: 'avery-sloan',
    name: 'Avery Sloan',
    agency: 'North Line Agency',
    location: 'Toronto, ON',
    genres: ['Thriller', 'Speculative', 'Horror'],
    wishlist: ['High-concept thrillers', 'Speculative mysteries', 'Beautifully weird premises'],
    responseWindow: 'Responds if interested within 8-10 weeks',
    submissionNotes: 'Query plus a one-page synopsis.',
    bio: 'Avery is especially interested in voicey speculative thrillers with clean hooks and big tension.',
    website: 'https://example.com/north-line',
    priority: 'medium'
  },
  {
    id: 'jo-merritt',
    name: 'Jo Merritt',
    agency: 'Signal Fire Books',
    location: 'Chicago, IL',
    genres: ['YA', 'Fantasy', 'Sci-Fi'],
    wishlist: ['YA with urgency', 'Inventive worldbuilding', 'Queer joy and danger in equal measure'],
    responseWindow: 'Average response time is 10 weeks',
    submissionNotes: 'Submit a query and first chapter.',
    bio: 'Jo looks for immediate voice and emotionally grounded speculative stories.',
    website: 'https://example.com/signal-fire-books',
    priority: 'watch'
  },
  {
    id: 'elena-park',
    name: 'Elena Park',
    agency: 'West Harbor Literary',
    location: 'Los Angeles, CA',
    genres: ['Nonfiction', 'Memoir', 'Narrative Journalism'],
    wishlist: ['Narrative nonfiction', 'Memoir with platform', 'Cultural criticism'],
    responseWindow: 'Responds to strong fits within 3-5 weeks',
    submissionNotes: 'Query and proposal overview for nonfiction.',
    bio: 'Elena represents idea-driven nonfiction with clear authority, specificity, and a strong voice.',
    website: 'https://example.com/west-harbor',
    priority: 'medium'
  },
  {
    id: 'marcus-vale',
    name: 'Marcus Vale',
    agency: 'Lantern Street Agency',
    location: 'Philadelphia, PA',
    genres: ['Mystery', 'Thriller', 'Crime'],
    wishlist: ['Propulsive mysteries', 'Small-town corruption', 'Morally messy protagonists'],
    responseWindow: 'Typically responds within 6 weeks',
    submissionNotes: 'Query and first 15 pages.',
    bio: 'Marcus is looking for crime and suspense novels with elegant pacing and a strong sense of place.',
    website: 'https://example.com/lantern-street',
    priority: 'high'
  },
  {
    id: 'talia-brooks',
    name: 'Talia Brooks',
    agency: 'Pine & Glass Literary',
    location: 'Seattle, WA',
    genres: ['Fantasy', 'Romantasy', 'YA'],
    wishlist: ['Voicey romantasy', 'Soft magic systems', 'Complicated sisterhoods'],
    responseWindow: 'Replies in 8-12 weeks',
    submissionNotes: 'Query only for initial submission.',
    bio: 'Talia gravitates toward commercial fantasy with lush atmosphere and immediate emotional hooks.',
    website: 'https://example.com/pine-glass',
    priority: 'high'
  },
  {
    id: 'owen-kade',
    name: 'Owen Kade',
    agency: 'North Pier Books',
    location: 'Portland, OR',
    genres: ['Literary Fiction', 'Upmarket Fiction', 'Short Story Collections'],
    wishlist: ['Unusual structures', 'Quiet obsessions', 'Regional fiction with voice'],
    responseWindow: 'If interested, responds in 4-8 weeks',
    submissionNotes: 'Query and first 5 pages pasted in email.',
    bio: 'Owen wants literary and upmarket work that feels emotionally precise and stylistically confident.',
    website: 'https://example.com/north-pier',
    priority: 'medium'
  },
  {
    id: 'priya-deshmukh',
    name: 'Priya Deshmukh',
    agency: 'Cedar House',
    location: 'Atlanta, GA',
    genres: ['Nonfiction', 'Business', 'Self-Help'],
    wishlist: ['Actionable big ideas', 'Expert-led nonfiction', 'Leadership with a fresh lens'],
    responseWindow: 'Average response time is 5 weeks',
    submissionNotes: 'Send a query with a short paragraph on audience and platform.',
    bio: 'Priya represents practical nonfiction with strong authority, clear positioning, and a broad readership angle.',
    website: 'https://example.com/cedar-house',
    priority: 'watch'
  },
  {
    id: 'lena-morales',
    name: 'Lena Morales',
    agency: 'Blue Current Literary',
    location: 'Miami, FL',
    genres: ['Romance', "Women's Fiction", 'Contemporary'],
    wishlist: ['Fresh romance setups', 'Latine-centered love stories', "Commercial women's fiction"],
    responseWindow: 'Usually replies within 6-10 weeks',
    submissionNotes: 'Query plus first chapter for romance and contemporary.',
    bio: 'Lena wants emotionally generous commercial fiction with warmth, chemistry, and a memorable hook.',
    website: 'https://example.com/blue-current',
    priority: 'high'
  },
  {
    id: 'devon-price',
    name: 'Devon Price',
    agency: 'Red Oak Literary',
    location: 'Austin, TX',
    genres: ['Sci-Fi', 'Speculative', 'Horror'],
    wishlist: ['Near-future dread', 'Smart speculative hooks', 'Techno-paranoia with heart'],
    responseWindow: 'Responds within 10 weeks for strong fits',
    submissionNotes: 'Query and a one-page synopsis.',
    bio: 'Devon is seeking speculative fiction that feels cinematic, unsettling, and emotionally grounded.',
    website: 'https://example.com/red-oak',
    priority: 'medium'
  },
  {
    id: 'hannah-cho',
    name: 'Hannah Cho',
    agency: 'Maple Line Agency',
    location: 'Vancouver, BC',
    genres: ['Middle Grade', 'YA', 'Graphic Novels'],
    wishlist: ['Adventure-forward MG', 'Graphic novels with heart', 'Funny voice-driven YA'],
    responseWindow: 'Average response time is 7 weeks',
    submissionNotes: 'Query letter with synopsis and sample pages if available.',
    bio: 'Hannah loves sharp, kid-centered storytelling and visual-forward projects with strong emotional beats.',
    website: 'https://example.com/maple-line',
    priority: 'watch'
  },
  {
    id: 'graham-finch',
    name: 'Graham Finch',
    agency: 'Stonebridge Literary',
    location: 'Denver, CO',
    genres: ['History', 'Biography', 'Narrative Nonfiction'],
    wishlist: ['Untold historical stories', 'Accessible scholarship', 'Big-idea biography'],
    responseWindow: 'Responds if interested in 6-9 weeks',
    submissionNotes: 'Query with short proposal snapshot and author bio.',
    bio: 'Graham represents deeply researched nonfiction that still reads with momentum and narrative energy.',
    website: 'https://example.com/stonebridge',
    priority: 'medium'
  },
  {
    id: 'samira-noor',
    name: 'Samira Noor',
    agency: 'Velvet Quill',
    location: 'London, UK',
    genres: ['Historical Fiction', 'Book Club Fiction', 'Literary Fiction'],
    wishlist: ['International settings', 'Intergenerational stakes', 'Elegant commercial fiction'],
    responseWindow: 'Usually replies in 8 weeks',
    submissionNotes: 'Send query and first 20 pages.',
    bio: 'Samira is drawn to emotionally rich fiction with broad appeal and a strong sense of history or migration.',
    website: 'https://example.com/velvet-quill',
    priority: 'high'
  },
  {
    id: 'beck-ramirez',
    name: 'Beck Ramirez',
    agency: 'Driftwood Literary',
    location: 'San Diego, CA',
    genres: ['Fantasy', 'Adventure', 'Middle Grade'],
    wishlist: ['Quest stories', 'Bright commercial fantasy', 'Humor with stakes'],
    responseWindow: 'Replies within 9-12 weeks',
    submissionNotes: 'Query only; requested material later.',
    bio: 'Beck wants adventurous fantasy with clean hooks, strong pacing, and wide commercial appeal.',
    website: 'https://example.com/driftwood',
    priority: 'watch'
  },
  {
    id: 'claire-iverson',
    name: 'Claire Iverson',
    agency: 'Holloway & Pine',
    location: 'Minneapolis, MN',
    genres: ['Memoir', 'Essays', 'Literary Nonfiction'],
    wishlist: ['Voice-driven memoir', 'Essay collections with cohesion', 'Cultural criticism'],
    responseWindow: 'Typically responds in 5-7 weeks',
    submissionNotes: 'Query plus a brief author bio and sample essay if applicable.',
    bio: 'Claire is interested in nonfiction with voice, argument, and emotional precision.',
    website: 'https://example.com/holloway-pine',
    priority: 'medium'
  },
  {
    id: 'emmett-cole',
    name: 'Emmett Cole',
    agency: 'Foxline Agency',
    location: 'Nashville, TN',
    genres: ['Thriller', 'Commercial Fiction', 'Suspense'],
    wishlist: ['Airport-book pacing', 'Domestic suspense', 'Page-turners with strong character engines'],
    responseWindow: 'Responds in 4-6 weeks',
    submissionNotes: 'Query and first 10 pages.',
    bio: 'Emmett wants compulsive commercial fiction with clean plotting and instant readability.',
    website: 'https://example.com/foxline',
    priority: 'high'
  }
];

@Injectable({ providedIn: 'root' })
export class AgentCatalogService {
  getAll(): AgentProfile[] {
    return AGENT_CATALOG;
  }

  getById(id: string): AgentProfile | undefined {
    return AGENT_CATALOG.find((agent) => agent.id === id);
  }
}
