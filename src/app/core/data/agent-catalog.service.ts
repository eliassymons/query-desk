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
