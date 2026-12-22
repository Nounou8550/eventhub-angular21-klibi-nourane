import { HubEvent } from '../models/hub-event';

export const EVENTS: HubEvent[] = [
  { id: 1, title: 'Atelier TypeScript', category: 'Atelier', date: '2027-01-15', place: 'Campus · Salle A', price: 0, imageUrl: 'images/atelier.svg', description: 'Découvre les types, les interfaces et les bases de TypeScript à travers des exercices pratiques.' },
  { id: 2, title: 'Conférence Intelligence artificielle', category: 'Conférence', date: '2027-01-22', place: 'Amphithéâtre central', price: 15, imageUrl: 'images/conference.svg', description: 'Une conférence accessible sur les usages de l’intelligence artificielle dans les projets étudiants.' },
  { id: 3, title: 'Rencontre des associations', category: 'Rencontre', date: '2027-02-03', place: 'Maison des étudiants', price: 0, imageUrl: 'images/rencontre.svg', description: 'Rencontre les associations du campus et échange avec leurs membres autour de leurs projets.' },
  { id: 4, title: 'Atelier Angular', category: 'Atelier', date: '2027-02-12', place: 'Campus · Lab 2', price: 10, imageUrl: 'images/atelier.svg', description: 'Construis une petite interface avec les composants standalone et les signals Angular.' },
  { id: 5, title: 'Tournoi de volley', category: 'Sport', date: '2027-02-20', place: 'Gymnase du campus', price: 5, imageUrl: 'images/sport.svg', description: 'Forme une équipe et participe à un tournoi convivial de volley entre étudiants.' },
  { id: 6, title: 'Conférence Cloud', category: 'Conférence', date: '2027-03-05', place: 'Amphithéâtre B', price: 20, imageUrl: 'images/conference.svg', description: 'Explore les principes du cloud et les possibilités offertes aux jeunes développeurs.' }
];
