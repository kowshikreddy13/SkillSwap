
import React from 'react';
import { User, Skill } from './types';

export const CATEGORIES = ['Coding', 'Design', 'Music', 'Language', 'Marketing', 'Academic'];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Max',
  avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXVdaV2so68hfTzkTAOcEm9Y0nzq4F1fMR9Q&s',
  skillsOffered: [{ id: 's1', name: 'React Development', category: 'Coding', level: 'Advanced' }],
  skillsWanted: [{ id: 's2', name: 'UI/UX Design', category: 'Design', level: 'Beginner' }],
  rating: 4.9,
  swapsCompleted: 12,
  points: 1250,
  level: 5,
  badges: ['Early Bird', 'Top Mentor', 'Fast Learner']
};

export const MOCK_OTHER_USERS: User[] = [
  {
    id: 'u2',
    name: 'Sarah Chen',
    avatar: 'https://picsum.photos/id/65/200',
    skillsOffered: [{ id: 's3', name: 'UI/UX Design', category: 'Design', level: 'Advanced' }],
    skillsWanted: [{ id: 's4', name: 'Python', category: 'Coding', level: 'Beginner' }],
    rating: 4.8,
    swapsCompleted: 24,
    points: 2400,
    level: 8,
    badges: ['Design Master']
  },
  {
    id: 'u3',
    name: 'Marcus Bell',
    avatar: 'https://picsum.photos/id/103/200',
    skillsOffered: [{ id: 's5', name: 'Spanish Fluency', category: 'Language', level: 'Advanced' }],
    skillsWanted: [{ id: 's6', name: 'React Development', category: 'Coding', level: 'Beginner' }],
    rating: 4.7,
    swapsCompleted: 8,
    points: 800,
    level: 3,
    badges: ['Language Guru']
  },
  {
    id: 'u4',
    name: 'Elena Vance',
    avatar: 'https://picsum.photos/id/177/200',
    skillsOffered: [{ id: 's7', name: 'Jazz Guitar', category: 'Music', level: 'Intermediate' }],
    skillsWanted: [{ id: 's8', name: 'Digital Marketing', category: 'Marketing', level: 'Beginner' }],
    rating: 5.0,
    swapsCompleted: 5,
    points: 500,
    level: 2,
    badges: ['Rookie']
  }
];
