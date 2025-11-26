export interface Program {
  id: string;
  title: string;
  slug: string;
  description: string;
  full_content: string;
  category: string;
  target_audience: string;
  image_url: string;
  application_link: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ImpactStory {
  id: string;
  title: string;
  slug: string;
  beneficiary_name: string;
  beneficiary_location: string;
  story_content: string;
  image_url: string;
  video_url?: string;
  program_id?: string;
  is_featured: boolean;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image_url: string;
  order_position: number;
  is_leadership: boolean;
  created_at: string;
}

export interface Resource {
  id: string;
  title: string;
  slug: string;
  description: string;
  resource_type: string;
  file_url: string;
  download_count: number;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  registration_link: string;
  is_past: boolean;
  created_at: string;
}

export interface VolunteerApplication {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  interest_area: string;
  message: string;
}

export interface ProgramApplication {
  program_id: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  application_data?: Record<string, unknown>;
}
