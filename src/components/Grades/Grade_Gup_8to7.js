import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade8to7() {
  return <GradePage grade={grades['8to7']} />;
}
