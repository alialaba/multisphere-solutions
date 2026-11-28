/**
 * Photo registry — PLACEHOLDER IMAGES from Unsplash (free licence), see CREDITS.md.
 *
 * To use real photos: replace the .jpg file with the same name (any size ≥ 1600px
 * wide works; astro:assets generates responsive WebP/AVIF), then update the alt
 * text below so it describes the new photo.
 */
import type { ImageMetadata } from 'astro';

import heroCollaboration from './hero-collaboration.jpg';
import heroMeeting from './hero-meeting.jpg';
import heroAudience from './hero-audience.jpg';
import aboutTeamDiscussion from './about-team-discussion.jpg';
import serviceEducation from './service-education.jpg';
import serviceResearch from './service-research.jpg';
import serviceTraining from './service-training.jpg';
import serviceHr from './service-hr.jpg';
import serviceDigital from './service-digital.jpg';
import projectClassroom from './project-classroom.jpg';
import projectLectureHall from './project-lecture-hall.jpg';
import projectDigitalSkills from './project-digital-skills.jpg';
import insightAnalyst from './insight-analyst.jpg';
import insightPanel from './insight-panel.jpg';
import insightEvent from './insight-event.jpg';
import careersWorkspace from './careers-workspace.jpg';
import contactConsultation from './contact-consultation.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

const p = (src: ImageMetadata, alt: string): Photo => ({ src, alt });

export const photos = {
  heroCollaboration: p(heroCollaboration, 'Three women discussing documents and a laptop in a bright office lounge'),
  heroMeeting: p(heroMeeting, 'Professionals working on laptops around a boardroom table'),
  heroAudience: p(heroAudience, 'Participants listening attentively during a session'),
  aboutTeamDiscussion: p(aboutTeamDiscussion, 'Three colleagues in conversation at a meeting table'),
  serviceEducation: p(serviceEducation, 'A student reading aloud in a busy classroom'),
  serviceResearch: p(serviceResearch, 'A researcher taking notes beside a laptop at her desk'),
  serviceTraining: p(serviceTraining, 'A facilitator addressing a seated group during a workshop'),
  serviceHr: p(serviceHr, 'Colleagues planning together over papers at a workshop table'),
  serviceDigital: p(serviceDigital, 'Two colleagues reviewing work on a laptop in a shared workspace'),
  projectClassroom: p(projectClassroom, 'A teacher instructing students in a classroom'),
  projectLectureHall: p(projectLectureHall, 'Students seated in a lecture hall'),
  projectDigitalSkills: p(projectDigitalSkills, 'Two learners working on laptops during a skills session'),
  insightAnalyst: p(insightAnalyst, 'A young man working on a laptop'),
  insightPanel: p(insightPanel, 'Speakers taking part in a panel discussion'),
  insightEvent: p(insightEvent, 'Two women seated in the audience at an event'),
  careersWorkspace: p(careersWorkspace, 'A professional smiling while working on a laptop'),
  contactConsultation: p(contactConsultation, 'Two women in a one-to-one meeting by a window'),
} as const satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
